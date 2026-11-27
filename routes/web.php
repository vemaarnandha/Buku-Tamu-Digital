<?php

use App\Http\Controllers\Dashboard\FaqController as DashboardFaqController;
use App\Http\Controllers\Dashboard\JamLayananController as DashboardJamLayananController;
use App\Http\Controllers\Dashboard\KunjunganController as DashboardKunjunganController;
use App\Http\Controllers\Dashboard\PegawaiController as DashboardPegawaiController;
use App\Http\Controllers\Dashboard\RekapController as DashboardRekapController;
use App\Http\Controllers\Dashboard\RingkasanController as DashboardRingkasanController;
use App\Http\Controllers\Dashboard\TugasController as DashboardTugasController;
use App\Http\Controllers\Dashboard\UnitController as DashboardUnitController;
use App\Http\Controllers\Dashboard\UserController as DashboardUserController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FaqController;
use App\Http\Controllers\Guest\KunjunganController as GuestKunjunganController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RatingController;
use Illuminate\Support\Facades\Route;

Route::get('/', [GuestKunjunganController::class, 'create'])->name('home');
Route::get('/kunjungan/create', [GuestKunjunganController::class, 'create'])
    ->middleware('throttle:20,1')
    ->name('kunjungan.create');
Route::post('/kunjungan', [GuestKunjunganController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('kunjungan.store');
Route::get('/kunjungan/{kode_publik}/status', [GuestKunjunganController::class, 'status'])
    ->name('kunjungan.status');

Route::get('/rating', [RatingController::class, 'index'])->middleware('throttle:20,1')->name('rating.index');
Route::post('/rating', [RatingController::class, 'store'])->middleware('throttle:10,1')->name('rating.store');
Route::get('/faq', [FaqController::class, 'index'])->name('faq.index');
Route::post('/faq/tanya', [FaqController::class, 'ask'])->middleware('throttle:20,1')->name('faq.tanya');

Route::get('/dashboard', DashboardController::class)
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

// Role-protected dashboard areas (placeholders for later phases)
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard/kunjungan', [DashboardKunjunganController::class, 'index'])->middleware('role:resepsionis,admin')->name('dashboard.kunjungan.index');
    Route::get('/dashboard/kunjungan/{kunjungan}', [DashboardKunjunganController::class, 'show'])->middleware('role:resepsionis,admin,pegawai')->name('dashboard.kunjungan.show');
    Route::patch('/dashboard/kunjungan/{kunjungan}/klasifikasi', [DashboardKunjunganController::class, 'klasifikasi'])->middleware('role:resepsionis,admin')->name('dashboard.kunjungan.klasifikasi');
    Route::patch('/dashboard/kunjungan/{kunjungan}/pegawai', [DashboardKunjunganController::class, 'pegawai'])->middleware('role:resepsionis,admin')->name('dashboard.kunjungan.pegawai');
    Route::patch('/dashboard/kunjungan/{kunjungan}/status', [DashboardKunjunganController::class, 'status'])->middleware('role:resepsionis,admin,pegawai')->name('dashboard.kunjungan.status');
    Route::get('/dashboard/tugas', [DashboardTugasController::class, 'index'])->middleware('role:pegawai')->name('dashboard.tugas.index');
    Route::get('/dashboard/rekap', [DashboardRekapController::class, 'index'])->middleware('role:resepsionis,admin,pimpinan')->name('dashboard.rekap.index');
    Route::get('/dashboard/ringkasan', [DashboardRingkasanController::class, 'index'])->middleware('role:admin,pimpinan')->name('dashboard.ringkasan.index');

    Route::prefix('dashboard')->group(function () {
        Route::middleware('role:resepsionis,admin')->group(function () {
            Route::resource('units', DashboardUnitController::class)->names('dashboard.units');
            Route::resource('pegawai', DashboardPegawaiController::class)->names('dashboard.pegawai');
            Route::resource('jam-layanan', DashboardJamLayananController::class)->names('dashboard.jam-layanan');
            Route::resource('faq', DashboardFaqController::class)->names('dashboard.faq');
        });

        Route::middleware('role:admin')->group(function () {
            Route::resource('users', DashboardUserController::class)->names('dashboard.users');
        });
    });
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
