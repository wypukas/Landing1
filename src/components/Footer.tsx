export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="mb-2">© 2025 Dantų Implantacijos Klinika. Visos teisės saugomos.</p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">
              Privatumo politika
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Paslaugų teikimo taisyklės
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Kontaktai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
