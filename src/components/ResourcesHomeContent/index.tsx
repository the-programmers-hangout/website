import React, { FC, HTMLAttributes } from "react"
import { Markdown } from "../Markdown"
import { ResourcesList } from "../ResourcesList"

interface IResourcesHomeContent extends HTMLAttributes<HTMLDivElement> {
  language: string
  body: any
}

export const ResourcesHomeContent: FC<IResourcesHomeContent> = (props) => {
  return (
    <>
      <p className="font-header text-base font-bold">
        A community-curated list of projects and coding challenges that you can take on if 
        you&apos;re out of ideas, want something to do, or just want to practice!
      </p>
      <p className="font-header text-base">
        If you don't like any of the ideas here and you have seriously looked through all of them, 
        start evaluating the apps and websites you use on a daily basis. 
        Find the flaws they have and the things you would change/add and work on your own version. 
        Alternatively, try to come up with an idea that relates to a hobby you have.
      </p>
      <ResourcesList relativeDirectory={props.language} />
      <div className="resources-home-box">
        <Markdown content={props.body} />
      </div>
    </>
  )
}
