"use client";

import { useEffect, useState } from "react";
import Loader from "./loader";

export default function LoaderGate() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 750);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading && <Loader />}
      <noscript>
        <style>{`.loading { display: none !important; }`}</style>
      </noscript>
    </>
  );
}
