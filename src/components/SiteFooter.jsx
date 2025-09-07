export default function SiteFooter(){
  return (
    <footer className="bg-base-200 border-t">
      <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <div className="text-2xl font-extrabold mb-2">snapcart</div>
          <p className="opacity-70">A minimal e-commerce demo built with React, Vite, and FastAPI.</p>
        </div>
        <nav className="grid gap-2">
          <h6 className="font-semibold mb-2">Company</h6>
          <a className="link link-hover">About</a>
          <a className="link link-hover">Careers</a>
          <a className="link link-hover">Blog</a>
        </nav>
        <nav className="grid gap-2">
          <h6 className="font-semibold mb-2">Support</h6>
          <a className="link link-hover">Help Center</a>
          <a className="link link-hover">Returns</a>
          <a className="link link-hover">Shipping</a>
        </nav>
        <nav className="grid gap-2">
          <h6 className="font-semibold mb-2">Legal</h6>
          <a className="link link-hover">Terms</a>
          <a className="link link-hover">Privacy</a>
          <a className="link link-hover">Security</a>
        </nav>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-4 py-4 text-sm opacity-70">
          © {new Date().getFullYear()} Snapcart. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
