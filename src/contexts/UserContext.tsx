"use client";

import type { User } from "@/types";
import { createContext } from "react";

export const UserContext = createContext<User>({ emailAddress: null, displayName: null, companyName: null });
