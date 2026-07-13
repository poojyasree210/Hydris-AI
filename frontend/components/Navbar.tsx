import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 bg-white shadow">
      <h1 className="text-2xl font-bold text-blue-600">
        Hydris AI
      </h1>

      <Button>
        Upload PDF
      </Button>
    </nav>
  );
}