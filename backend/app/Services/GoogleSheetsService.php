<?php

namespace App\Services;

use Google\Client;
use Google\Service\Sheets;
use Google\Service\Sheets\ValueRange;

class GoogleSheetsService
{
    protected $service;
    protected $spreadsheetId;
    protected $worksheetName;

    public function __construct()
    {
        $this->spreadsheetId = env('GOOGLE_SHEETS_SPREADSHEET_ID');
        $this->worksheetName = env('GOOGLE_SHEETS_WORKSHEET_NAME', 'Expenses');
        
        $this->initializeService();
    }

    private function initializeService()
    {
        $client = new Client();
        $client->setAuthConfig(env('GOOGLE_SHEETS_CREDENTIALS_PATH'));
        $client->addScope(Sheets::SPREADSHEETS);
        
        $this->service = new Sheets($client);
    }

    public function addExpense(array $expense)
    {
        $values = [
            [
                $expense['timestamp'],
                $expense['description'],
                $expense['amount'],
                $expense['category'],
                $expense['latitude'] ?? '',
                $expense['longitude'] ?? '',
                $expense['place'] ?? ''
            ]
        ];

        $body = new ValueRange([
            'values' => $values
        ]);

        $range = $this->worksheetName . '!A:G';
        
        $result = $this->service->spreadsheets_values->append(
            $this->spreadsheetId,
            $range,
            $body,
            ['valueInputOption' => 'RAW']
        );

        return $result;
    }
}
