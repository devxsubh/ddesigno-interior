import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";

export default function GoBackButton() {
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Link href={"https://www.ddesigno.com/"}>
        <Button>ddesigno.com</Button>
      </Link>
    </div>
  );
}
