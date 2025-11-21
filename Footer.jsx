export default function Footer() {
  return (
    <footer className="bg-base-200 py-6 mt-8">
      <div className="container mx-auto text-center">
        <p>© {new Date().getFullYear()} Book Haven. All rights reserved.</p>
      </div>
    </footer>
  );
}
