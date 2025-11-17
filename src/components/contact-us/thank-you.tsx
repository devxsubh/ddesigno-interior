import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function ThankYou() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-primary">
      <div className="text-center space-y-6 p-8 max-w-2xl">
        <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
        <h1 className="text-4xl font-bold">Thank You!</h1>
        <p className="text-xl">
          We have received your message and appreciate you taking the time to
          reach out to us.
        </p>
        <p className="text-lg">
          Our team will review your inquiry and get back to you as soon as
          possible.
        </p>
        <div className="pt-6">
          <Link href="/">
            <Button className=" border-primary hover:bg-primary  transition-colors">
              Return to Homepage
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
