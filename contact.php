<?php
/**
 * GONDIA GANG — Contact Form Handler
 * Place this file on your PHP server alongside the HTML files
 * Configure the $to email below to receive form submissions
 */

header('Content-Type: application/json');

// --- Configuration ---
$to_email    = 'gondia.gang@gmail.com'; // Change to your email
$site_name   = 'Gondia Gang';

// --- Security ---
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request.']);
    exit;
}

// --- Sanitize Inputs ---
function clean($str) {
    return htmlspecialchars(trim(strip_tags($str)));
}

$form_type = clean($_POST['form_type'] ?? 'contact');
$name      = clean($_POST['name']     ?? '');
$phone     = clean($_POST['phone']    ?? '');
$email     = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$message   = clean($_POST['message']  ?? '');
$business  = clean($_POST['business'] ?? '');
$package   = clean($_POST['package']  ?? '');
$budget    = clean($_POST['budget']   ?? '');
$subject   = clean($_POST['subject']  ?? 'General Enquiry');

// --- Validate Required Fields ---
if (empty($name) || empty($phone) || empty($message)) {
    echo json_encode(['success' => false, 'message' => 'Please fill all required fields.']);
    exit;
}

// --- Build Email ---
if ($form_type === 'collab') {
    $subject_line = "🔥 New Collaboration Enquiry – $name ($business)";
    $body = "
New collaboration / promotion enquiry received!

Name      : $name
Phone     : $phone
Business  : $business
Package   : $package
Budget    : $budget
Message   :
$message

---
Sent from Gondia Gang Website
";
} else {
    $subject_line = "📩 New Contact Message – $name ($subject)";
    $body = "
New contact form submission!

Name    : $name
Phone   : $phone
Email   : $email
Subject : $subject
Message :
$message

---
Sent from Gondia Gang Website
";
}

$headers  = "From: noreply@gondiagang.in\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// --- Send Email ---
$sent = mail($to_email, $subject_line, $body, $headers);

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Message sent successfully!']);
} else {
    // Fallback: log to file if mail fails
    $log_entry = date('Y-m-d H:i:s') . " | $form_type | $name | $phone | $message\n";
    file_put_contents(__DIR__ . '/submissions.log', $log_entry, FILE_APPEND);
    echo json_encode(['success' => false, 'message' => 'Mail server error. Try WhatsApp!']);
}
?>
