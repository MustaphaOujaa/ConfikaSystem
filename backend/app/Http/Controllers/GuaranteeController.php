<?php

namespace App\Http\Controllers;

use App\Models\Guarantee;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;

class GuaranteeController extends Controller
{
    /**
     * Display a listing of guarantees (accessible by all authenticated roles).
     */
    public function index(Request $request): JsonResponse
    {
        $query = Guarantee::with(['user:id,name,role']);

        if ($request->filled('search')) {
            $s = trim($request->query('search'));
            $tokens = preg_split('/\s+/', $s, -1, PREG_SPLIT_NO_EMPTY);
            foreach ($tokens as $token) {
                $query->where(function ($q) use ($token) {
                    $q->where('guarantee_number', 'like', "%{$token}%")
                      ->orWhere('client_name', 'like', "%{$token}%")
                      ->orWhere('client_phone', 'like', "%{$token}%")
                      ->orWhere('client_cin', 'like', "%{$token}%")
                      ->orWhere('device_brand', 'like', "%{$token}%")
                      ->orWhere('device_model', 'like', "%{$token}%")
                      ->orWhere('device_imei', 'like', "%{$token}%")
                      ->orWhere('device_type_label', 'like', "%{$token}%")
                      ->orWhere('device_type', 'like', "%{$token}%");
                });
            }
        }

        if ($request->filled('device_type') && $request->query('device_type') !== 'all') {
            $query->where('device_type', $request->query('device_type'));
        }

        $todayStr = Carbon::today()->toDateString();
        if ($request->filled('status') && $request->query('status') !== 'all') {
            if ($request->query('status') === 'active') {
                $query->whereDate('end_date', '>=', $todayStr);
            } elseif ($request->query('status') === 'expired') {
                $query->whereDate('end_date', '<', $todayStr);
            }
        }

        $guarantees = $query->orderBy('created_at', 'desc')->get();

        $activeCount = Guarantee::whereDate('end_date', '>=', $todayStr)->count();
        $totalCount = Guarantee::count();

        return response()->json([
            'data' => $guarantees,
            'stats' => [
                'total_count' => $totalCount,
                'active_count' => $activeCount,
            ],
        ]);
    }

    /**
     * Store a newly created guarantee certificate.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'language' => 'required|in:ar,fr',
            'client_name' => 'required|string|max:150',
            'client_phone' => 'required|string|max:50',
            'client_cin' => 'nullable|string|max:80',
            'device_type' => 'required|string|max:40',
            'device_type_label' => 'required|string|max:120',
            'device_brand' => 'required|string|max:100',
            'device_model' => 'required|string|max:150',
            'device_imei' => ($request->input('device_type') === 'phone' ? 'required' : 'nullable') . '|string|max:100',
            'device_condition' => 'required|in:excellent,good,used_marks',
            'warranty_months' => 'required|integer|min:1|max:60',
            'start_date' => 'required|date',
            'accessories' => 'nullable|array',
            'other_accessory' => 'nullable|string|max:255',
            'terms' => 'required|array|min:1|max:8',
            'terms.*' => 'required|string|max:120',
        ]);

        $startDate = Carbon::parse($validated['start_date']);
        $endDate = (clone $startDate)->addMonths((int) $validated['warranty_months']);

        $prefix = 'GAR-' . $startDate->format('Ymd') . '-';
        $latest = Guarantee::where('guarantee_number', 'like', $prefix . '%')
            ->orderBy('id', 'desc')
            ->first();

        $nextSeq = 1;
        if ($latest && preg_match('/(\d+)$/', $latest->guarantee_number, $matches)) {
            $nextSeq = ((int) $matches[1]) + 1;
        }
        $guaranteeNumber = $prefix . str_pad((string) $nextSeq, 4, '0', STR_PAD_LEFT);

        $guarantee = Guarantee::create([
            'guarantee_number' => $guaranteeNumber,
            'user_id' => $request->user()?->id,
            'language' => $validated['language'],
            'client_name' => trim($validated['client_name']),
            'client_phone' => trim($validated['client_phone']),
            'client_cin' => isset($validated['client_cin']) ? trim($validated['client_cin']) : null,
            'device_type' => $validated['device_type'],
            'device_type_label' => trim($validated['device_type_label']),
            'device_brand' => trim($validated['device_brand']),
            'device_model' => trim($validated['device_model']),
            'device_imei' => isset($validated['device_imei']) ? trim($validated['device_imei']) : null,
            'device_condition' => $validated['device_condition'],
            'warranty_months' => (int) $validated['warranty_months'],
            'start_date' => $startDate->toDateString(),
            'end_date' => $endDate->toDateString(),
            'accessories' => $validated['accessories'] ?? [
                'charger' => false,
                'cable' => false,
                'case' => false,
                'other' => false,
            ],
            'other_accessory' => isset($validated['other_accessory']) ? trim($validated['other_accessory']) : null,
            'terms' => array_values(array_map('trim', $validated['terms'])),
        ]);

        $guarantee->load('user:id,name,role');

        return response()->json([
            'message' => 'Bon de garantie enregistré avec succès.',
            'data' => $guarantee,
        ], 201);
    }

    /**
     * Display the specified guarantee.
     */
    public function show(Guarantee $guarantee): JsonResponse
    {
        $guarantee->load('user:id,name,role');
        return response()->json($guarantee);
    }

    /**
     * Remove the specified guarantee (admin only).
     */
    public function destroy(Request $request, Guarantee $guarantee): JsonResponse
    {
        if ($request->user()?->role !== 'admin') {
            return response()->json(['message' => 'Action réservée aux administrateurs.'], 403);
        }

        $guarantee->delete();

        return response()->json(['message' => 'Bon de garantie supprimé.']);
    }
}
