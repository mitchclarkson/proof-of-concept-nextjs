"use client";

import type { AntiforgeryToken, GetAntiforgeryResponse } from "@/types";
import { useEffect, useState } from "react";

export const useAntiforgeryToken = (accessToken: string | undefined) => {
  const [antiforgeryToken, setAntiforgeryToken] = useState<AntiforgeryToken>({ name: "", value: "" });

  useEffect(() => {
    let isActive = true;

    if (isActive) {
      (async () => {
        const response = await fetch("http://localhost:5027/antiforgery", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          credentials: "include",
        });
        const { token } = (await response.json()) as GetAntiforgeryResponse;
        setAntiforgeryToken(token);
      })();
    }

    return () => {
      isActive = false;
    };
  }, [accessToken]);

  return antiforgeryToken;
};
