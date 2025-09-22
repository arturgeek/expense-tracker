<?php

use App\Http\Controllers\ExpenseController;

$router->get('/', function () use ($router) {
    return $router->app->version();
});

$router->get('/health', 'ExpenseController@health');
$router->post('/add-expense', 'ExpenseController@addExpense');
