<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\GoogleSheetsService;

class ExpenseController extends Controller
{
    protected $googleSheetsService;

    public function __construct(GoogleSheetsService $googleSheetsService)
    {
        $this->googleSheetsService = $googleSheetsService;
    }

    public function addExpense(Request $request)
    {
        try {
            $expense = $request->validate([
                'timestamp' => 'required|string',
                'description' => 'required|string|max:255',
                'amount' => 'required|numeric|min:0',
                'category' => 'required|string|max:100',
                'latitude' => 'nullable|numeric',
                'longitude' => 'nullable|numeric',
                'place' => 'nullable|string|max:255'
            ]);

            $result = $this->googleSheetsService->addExpense($expense);

            return response()->json([
                'success' => true,
                'message' => 'Expense added successfully',
                'data' => $result
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to add expense: ' . $e->getMessage()
            ], 500);
        }
    }

    public function health()
    {
        return response()->json(['status' => 'ok', 'timestamp' => now()]);
    }
}
