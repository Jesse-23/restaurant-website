function Footer() {
    return (
        <footer className="bg-[#0F1217] border-t border-t-[0.5px] border-white/6 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2025 Anida Restaurant. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-[#FF6B35] transition text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-[#FF6B35] transition text-sm">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 hover:text-[#FF6B35] transition text-sm">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
    )
}

export default Footer;