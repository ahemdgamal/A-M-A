<?php

header("Content-Type: application/json");

$api_key = "ZXlKaGJHY2lPaUpJVXpVeE1pSXNJblI1Y0NJNklrcFhWQ0o5LmV5SmpiR0Z6Y3lJNklrMWxjbU5vWVc1MElpd2ljSEp2Wm1sc1pWOXdheUk2TVRFek56QXhPU3dpYm1GdFpTSTZJbWx1YVhScFlXd2lmUS5ZNWNrUE1TUnBKRXV4WTZHVm1jZHZlb2dZN1NGTVlsb2hpaUM0SjdoRWpYU19SX3l3S0hQSTZISmxXMnBqTlotYkVRWGhJU3NDQnpxRHFoS2kxbU5Hdw==";

$integration_id = 5563942; // Online Card
$iframe_id = 1011634;

$data = json_decode(file_get_contents("php://input"), true);
$amount = $data["amount"] * 100; // بالمليم

// 1️⃣ Authentication
$auth = curl_init();
curl_setopt($auth, CURLOPT_URL, "https://accept.paymob.com/api/auth/tokens");
curl_setopt($auth, CURLOPT_RETURNTRANSFER, true);
curl_setopt($auth, CURLOPT_POSTFIELDS, json_encode([
    "api_key" => $api_key
]));
curl_setopt($auth, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
$response = curl_exec($auth);
curl_close($auth);

$response = json_decode($response, true);
$token = $response["token"];

// 2️⃣ Create Order
$order = curl_init();
curl_setopt($order, CURLOPT_URL, "https://accept.paymob.com/api/ecommerce/orders");
curl_setopt($order, CURLOPT_RETURNTRANSFER, true);
curl_setopt($order, CURLOPT_POSTFIELDS, json_encode([
    "auth_token" => $token,
    "delivery_needed" => false,
    "amount_cents" => $amount,
    "currency" => "EGP",
    "items" => []
]));
curl_setopt($order, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
$order_response = curl_exec($order);
curl_close($order);

$order_response = json_decode($order_response, true);
$order_id = $order_response["id"];

// 3️⃣ Payment Key
$payment = curl_init();
curl_setopt($payment, CURLOPT_URL, "https://accept.paymob.com/api/acceptance/payment_keys");
curl_setopt($payment, CURLOPT_RETURNTRANSFER, true);
curl_setopt($payment, CURLOPT_POSTFIELDS, json_encode([
    "auth_token" => $token,
    "amount_cents" => $amount,
    "expiration" => 3600,
    "order_id" => $order_id,
    "billing_data" => [
        "first_name" => "Ahmed",
        "last_name" => "Gamal",
        "email" => "test@test.com",
        "phone_number" => "01000000000",
        "country" => "EG",
        "city" => "Cairo",
        "street" => "NA",
        "building" => "NA",
        "floor" => "NA",
        "apartment" => "NA"
    ],
    "currency" => "EGP",
    "integration_id" => $integration_id
]));
curl_setopt($payment, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
$payment_response = curl_exec($payment);
curl_close($payment);

$payment_response = json_decode($payment_response, true);
$payment_token = $payment_response["token"];

$iframe_url = "https://accept.paymob.com/api/acceptance/iframes/$iframe_id?payment_token=$payment_token";

echo json_encode(["iframe_url" => $iframe_url]);
?>