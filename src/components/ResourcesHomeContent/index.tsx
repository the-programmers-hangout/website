import React, { FC, HTMLAttributes } from "react"
import { Markdown } from "../Markdown"
import { ResourcesList } from "../ResourcesList"

interface IResourcesHomeContent extends HTMLAttributes<HTMLDivElement> {
  language: string
  body: any
  // Paragraphs from the intro's `lead` frontmatter. When set, they replace
  // the generic "Resources" blurb and the "Extra resources" heading, for
  // intro pages whose markdown is the page itself (e.g. projects).
  lead?: string[]
}

export const ResourcesHomeContent: FC<IResourcesHomeContent> = (props) => {
  const [firstLead, ...restLead] = props.lead ?? []

  return (
    <>
      {firstLead ? (
        <>
          <p className="font-header text-base font-bold">{firstLead}</p>
          {restLead.map((paragraph) => (
            <p key={paragraph} className="font-header text-base">
              {paragraph}
            </p>
          ))}
        </>
      ) : (
        <>
          <h2 className="font-header text-2xl">Resources</h2>
          <p className="font-header text-base font-bold">
            Written by and for TPH members, short introduction topics to
            commonly answered questions.
          </p>
        </>
      )}
      <ResourcesList relativeDirectory={props.language} />
      <div className="resources-home-box">
        {!firstLead && (
          <h2 className="font-header text-2xl">Extra resources</h2>
        )}
        <Markdown content={props.body} />
      </div>
    </>
  )
}
