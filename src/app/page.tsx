import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { Countdown } from "@/components/countdown";
import { Divider } from "@/components/divider";
import { Dropdown, DropdownButton, DropdownItem, DropdownMenu } from "@/components/dropdown";
import { Heading, Subheading } from "@/components/heading";
import { Text } from "@/components/text";
import type { GetDocumentsResponse } from "@/types";
import { getAccessToken } from "@auth0/nextjs-auth0";
import { ArrowDownTrayIcon, ChevronDownIcon, PlusIcon } from "@heroicons/react/16/solid";
import { DocumentIcon } from "@heroicons/react/24/outline";

async function getDocuments() {
  const { accessToken } = await getAccessToken();

  try {
    const response = await fetch("http://localhost:5027/documents", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return (await response.json()) as GetDocumentsResponse;
  } catch (error) {
    return { documents: [] };
  }
}

export default async function Dashboard() {
  const { documents } = await getDocuments();

  return (
    <div>
      <Heading>Dashboard</Heading>
      <Divider className="mt-4 mb-6 lg:mb-10" />
      {documents.length === 0 ? (
        <div className="text-center">
          <div className="mb-4">
            <DocumentIcon className="h-12 mx-auto text-zinc-500 w-12 dark:text-zinc-400" />
          </div>
          <Subheading className="mb-1">No documents</Subheading>
          <Text className="mb-4">Get started by creating a new document.</Text>
          <Button href="/notice-of-intention/create">
            <PlusIcon />
            Create new document
          </Button>
        </div>
      ) : (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 py-5">
            <div>
              <Subheading>Documents</Subheading>
              <Text>Documents are permanently deleted after 24 hours.</Text>
            </div>
            <div className="flex-shrink-0">
              <Button href="/notice-of-intention/create">
                <PlusIcon />
                Create new document
              </Button>
            </div>
          </div>
          <Divider />
          <ul role="list" className="divide-y divide-gray-100">
            {documents.map((document) => (
              <li key={document.id} className="flex items-center justify-between gap-x-6 py-5">
                <div className="min-w-0">
                  <div className="flex items-start gap-x-3">
                    <Subheading>{document.name}</Subheading>
                    <Badge color="zinc">Notice of Intention</Badge>
                    <Badge color="yellow">In Progress</Badge>
                  </div>
                  <div className="mt-1 flex items-center gap-x-2 text-xs leading-5 text-gray-500">
                    <p className="truncate">Created by {document.userDisplayName}</p>
                    <svg viewBox="0 0 2 2" className="h-0.5 w-0.5 fill-current">
                      <circle cx={1} cy={1} r={1} />
                    </svg>
                    <p className="whitespace-nowrap">
                      <Countdown iso={document.createdOn} />
                    </p>
                  </div>
                </div>
                <div className="flex flex-none items-center gap-x-4">
                  <Button outline>
                    <ArrowDownTrayIcon />
                    Download <span className="sr-only">{document.name}</span>
                  </Button>
                  <Dropdown>
                    <DropdownButton outline>
                      Actions
                      <ChevronDownIcon />
                    </DropdownButton>
                    <DropdownMenu>
                      <DropdownItem href={`/notice-of-intention/${document.id}/1`}>Edit</DropdownItem>
                      <DropdownItem>Delete permanently</DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
