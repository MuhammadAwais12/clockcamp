import { ChevronRight } from "lucide-react"
import Link from "next/link"
import { Fragment } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { type TAttentionItem } from "@/lib/types/dashboard.types"
import { cn } from "@/lib/utils"

const TONE_CLASSES: Record<TAttentionItem["tone"], string> = {
  warning: "bg-warning text-warning-foreground",
  destructive: "bg-destructive/10 text-destructive",
  info: "bg-info text-info-foreground",
  accent: "bg-accent text-primary",
}

type NeedsAttentionProps = {
  items: TAttentionItem[]
}

const NeedsAttention = ({ items }: NeedsAttentionProps) => {
  return (
    <Card className="gap-4 pb-2">
      <CardHeader>
        <CardTitle>
          <h2>Needs your attention</h2>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <ItemGroup className="gap-0">
          {items.map(({ title, description, href, icon: Icon, tone }) => (
            <Fragment key={title}>
              <ItemSeparator className="my-0" />
              <div role="listitem" className="py-1">
                <Item
                  className="flex-nowrap gap-3 px-0 py-2.5"
                  render={<Link href={href} prefetch={false} />}
                >
                  <ItemMedia
                    variant="icon"
                    className={cn("size-9 rounded-lg", TONE_CLASSES[tone])}
                  >
                    <Icon aria-hidden />
                  </ItemMedia>
                  <ItemContent className="min-w-0 gap-0">
                    <ItemTitle>{title}</ItemTitle>
                    <ItemDescription className="text-xs">
                      {description}
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <ChevronRight
                      className="size-4 text-muted-foreground"
                      aria-hidden
                    />
                  </ItemActions>
                </Item>
              </div>
            </Fragment>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  )
}

export default NeedsAttention
