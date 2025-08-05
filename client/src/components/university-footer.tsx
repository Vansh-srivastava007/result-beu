export default function UniversityFooter() {
  return (
    <footer className="bg-accent-grey border-t border-border-grey mt-auto">
      <div className="container mx-auto px-4 py-4 max-w-md">
        <p className="text-xs text-center text-gray-600">
          Copyright © 2025 onwards - All rights reserved - Bihar Engineering University, Patna
        </p>
        
        <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs">
          <a href="#" className="text-institutional-blue hover:underline">
            Contact Us
          </a>
          <a href="#" className="text-institutional-blue hover:underline">
            Privacy Policy
          </a>
          <a href="#" className="text-institutional-blue hover:underline">
            Terms of Use
          </a>
        </div>
      </div>
    </footer>
  );
}