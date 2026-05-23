<?php
header('Content-Type: text/html; charset=UTF-8');
if (file_exists(__DIR__ . '/index.html')) {
    readfile(__DIR__ . '/index.html');
} else {
    echo '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Index</title></head><body><p>Halaman tidak ditemukan.</p></body></html>';
}
