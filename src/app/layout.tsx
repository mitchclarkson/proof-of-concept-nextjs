import {
  Dropdown,
  DropdownButton,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  DropdownLabel,
  DropdownMenu,
} from "@/components/dropdown";
import { Logo } from "@/components/logo";
import { Navbar, NavbarItem, NavbarSection, NavbarSpacer } from "@/components/navbar";
import { StackedLayout } from "@/components/stacked-layout";
import { SubscriptionBadge } from "@/components/subscription-badge";
import { Text } from "@/components/text";
import { Providers } from "@/contexts/Providers";
import type { GetUserResponse } from "@/types";
import { getAccessToken } from "@auth0/nextjs-auth0";
import { ArrowRightStartOnRectangleIcon, Bars3Icon } from "@heroicons/react/16/solid";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "InsolvX",
  description: "TODO",
};

const inter = Inter({ subsets: ["latin"] });

async function getUser() {
  const { accessToken } = await getAccessToken();

  try {
    const response = await fetch("http://localhost:5027/user", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return (await response.json()) as GetUserResponse;
  } catch (error) {
    return { user: { emailAddress: null, displayName: null, companyName: null } };
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { user } = await getUser();

  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers user={user}>
          <StackedLayout
            navbar={
              <Navbar>
                <Logo />
                <NavbarSpacer />
                <NavbarSection>
                  <SubscriptionBadge />
                  <Text>{user.companyName}</Text>
                  <Dropdown>
                    <DropdownButton as={NavbarItem}>
                      <Bars3Icon />
                    </DropdownButton>
                    <DropdownMenu className="min-w-64" anchor="bottom end">
                      <DropdownHeader>
                        <div className="pr-6">
                          <div className="text-xs text-zinc-500 dark:text-zinc-400">{user.displayName}</div>
                          <div className="text-sm/7 font-semibold text-zinc-800 dark:text-white">
                            {user.emailAddress}
                          </div>
                        </div>
                      </DropdownHeader>
                      <DropdownDivider />
                      <DropdownItem href="/api/auth/logout">
                        <ArrowRightStartOnRectangleIcon />
                        <DropdownLabel>Log out</DropdownLabel>
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </NavbarSection>
              </Navbar>
            }
            sidebar={null}
          >
            {children}
          </StackedLayout>
        </Providers>
      </body>
    </html>
  );
}
