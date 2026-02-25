import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const envExample = path.join(root, '.env.example');
const envLocal = path.join(root, '.env.local');

if (!fs.existsSync(envExample)) {
  console.error('❌ .env.example tidak ditemukan.');
  process.exit(1);
}

if (!fs.existsSync(envLocal)) {
  fs.copyFileSync(envExample, envLocal);
  console.log('✅ Berhasil membuat .env.local dari .env.example');
} else {
  console.log('ℹ️ .env.local sudah ada, tidak ditimpa.');
}

const packageJsonPath = path.join(root, 'package.json');
if (!fs.existsSync(packageJsonPath)) {
  console.error('❌ package.json tidak ditemukan.');
  process.exit(1);
}

console.log('\nLangkah berikutnya:');
console.log('1) Untuk tes UI lokal, NEXT_PUBLIC_APP_URL sudah cukup.');
console.log('2) Isi variabel Supabase/Stripe/OpenAI/Resend hanya jika mau aktifkan fiturnya.');
console.log('3) Jalankan: npm run dev');
console.log('4) Buka: http://localhost:3000');
