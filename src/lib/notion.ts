import { Client } from "@notionhq/client";
import { NotionFeedItem, ChecklistCategory } from "@/types";

// Initialize the Notion client - API key comes from environment variable
const notion = process.env.NOTION_API_KEY
  ? new Client({ auth: process.env.NOTION_API_KEY })
  : null;

const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID || "";

export async function getNotionFeedItems(): Promise<NotionFeedItem[]> {
  if (!notion || !NOTION_DATABASE_ID) {
    return [];
  }

  try {
    const response = await notion.databases.query({
      database_id: NOTION_DATABASE_ID,
      sorts: [{ property: "Last edited time", direction: "descending" }],
    });

    return response.results.map((page) => {
      const p = page as Record<string, unknown>;
      const properties = p.properties as Record<string, Record<string, unknown>>;

      return {
        id: p.id as string,
        title: extractTitle(properties),
        content: extractRichText(properties, "Content"),
        category: extractSelect(properties, "Category") as ChecklistCategory,
        source: "notion" as const,
        lastSynced: new Date().toISOString(),
      };
    });
  } catch (error) {
    console.error("Failed to fetch from Notion:", error);
    return [];
  }
}

function extractTitle(
  properties: Record<string, Record<string, unknown>>
): string {
  const titleProp = properties["Name"] || properties["Title"];
  if (!titleProp) return "";
  const titleArray = titleProp.title as Array<{ plain_text: string }>;
  return titleArray?.[0]?.plain_text || "";
}

function extractRichText(
  properties: Record<string, Record<string, unknown>>,
  key: string
): string {
  const prop = properties[key];
  if (!prop) return "";
  const richText = prop.rich_text as Array<{ plain_text: string }>;
  return richText?.[0]?.plain_text || "";
}

function extractSelect(
  properties: Record<string, Record<string, unknown>>,
  key: string
): string {
  const prop = properties[key];
  if (!prop) return "equipment";
  const select = prop.select as { name: string } | null;
  return select?.name?.toLowerCase() || "equipment";
}

export async function syncNotionItem(pageId: string, completed: boolean) {
  if (!notion) return;

  try {
    await notion.pages.update({
      page_id: pageId,
      properties: {
        Status: {
          checkbox: completed,
        },
      },
    });
  } catch (error) {
    console.error("Failed to sync to Notion:", error);
  }
}
