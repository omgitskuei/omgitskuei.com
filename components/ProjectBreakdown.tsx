'use client'

import { ExpandableBox } from "./ExpandableBox";
import { useI18n } from "@/components/Providers/I18nProvider";

export const ProjectBreakdown = ({
    projectName,
    createDate,
    updateDate,
    summary,
    goal,
    technologyUsed,
    scope,
    limitations
}: {
    projectName: string,
    createDate: string,
    updateDate: string,
    summary: string[],
    goal: string,
    technologyUsed: string[],
    scope: string[],
    limitations: string[]

}) => {

    const { i18n } = useI18n();

    return (
        <div style={{
            width: "100%",
        }}>
            {/* Details */}
            <br />
            <div>
                <label htmlFor="projectName">{i18n.projectBreakdown.projectName}: </label>
                <span>{projectName}</span>
            </div>
            <div>
                <label htmlFor="createDate">{i18n.projectBreakdown.createDate}: </label>
                <span>{createDate}</span>
            </div>
            <div>
                <label htmlFor="updateDate">{i18n.projectBreakdown.updateDate}: </label>
                <span>{updateDate}</span>
            </div>

            {/* Summary */}
            <br />
            <div>
                {
                    summary.map((string, index) => {
                        return (
                            <p key={index}>{string}</p>
                        )
                    })
                }
            </div>

            {/* Goal */}
            <br />
            <ExpandableBox header={i18n.projectBreakdown.goal}
                defaultIsOpen={true}>
                <p>{goal}</p>
            </ExpandableBox>

            {/* Toolkit */}
            <br />
            <ExpandableBox header={i18n.projectBreakdown.toolkit}
                defaultIsOpen={true}>
                <ul style={{ columnCount: 2, columnGap: "1em", listStylePosition: "inside" }}>
                    {
                        technologyUsed.map((item, index) => {
                            return (
                                <li key={`${item}_${index}`}>{item}</li>
                            )
                        })
                    }
                </ul>
            </ExpandableBox>

            {/* Scope */}
            <br />
            <ExpandableBox header={i18n.projectBreakdown.scope} defaultIsOpen={true}>
                {
                    scope.map((string, index) => {
                        return (
                            <p key={index}>{string}</p>
                        )
                    })
                }
            </ExpandableBox>

            {/* Limitations */}
            <br />
            <ExpandableBox header={i18n.projectBreakdown.limitations} defaultIsOpen={true}>
                {
                    limitations.map((string, index) => {
                        return (
                            <p key={index}>{string}</p>
                        )
                    })
                }
            </ExpandableBox>
            <br />
        </div>
    )
}