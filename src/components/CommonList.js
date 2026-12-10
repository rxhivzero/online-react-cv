import React from 'react';
import mergeClassNames from 'classnames';
import BulmaCSS from '@src/bulma.module.scss';
import Styles from '@src/ReactCV.module.scss';
import Section from './Section';
import { getFixedUrl } from '../utils';
import { PureTagList } from './TagsList';

// "標籤：內容" or "Label: content" → bold label; English needs ": " so URLs are not split.
const LABEL_RE = /^([^：:]{1,40}?)(：|: )(.+)$/;

const renderLine = (line) => {
    const match = line.match(LABEL_RE);
    if (!match) return line;
    return (
        <>
            <strong>{match[1]}</strong>
            {match[2]}
            {match[3]}
        </>
    );
};

// First line is the summary, the remaining lines become a bullet list.
const Description = ({ text }) => {
    if (!text) return null;
    const lines = String(text)
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
    if (lines.length <= 1) {
        return <p className={Styles.descriptionSummary}>{lines[0]}</p>;
    }
    // Only treat the first line as a summary when the bullets below it are labelled.
    const hasLabels = lines.slice(1).some((line) => LABEL_RE.test(line));
    const [summary, ...highlights] = hasLabels ? lines : [null, ...lines];
    return (
        <div className={Styles.description}>
            {summary && <p className={Styles.descriptionSummary}>{summary}</p>}
            <ul className={Styles.descriptionList}>
                {highlights.map((line, index) => (
                    <li key={index}>{renderLine(line)}</li>
                ))}
            </ul>
        </div>
    );
};

export default class CommonList extends React.Component {
    render() {
        const { title, description, icon, items, xtraClassName } = this.props;

        return (
            <Section xtraClassName={xtraClassName} title={title} content={description} icon={icon}>
                <div
                    className={mergeClassNames(
                        BulmaCSS.container,
                        BulmaCSS['is-medium'],
                        Styles.commonListContainer,
                    )}
                >
                    {items.map((item, index) => {
                        const {
                            authority,
                            authorityWebSite,
                            authorityMeta,
                            rightSide,
                            title,
                            description,
                            descriptionTags,
                        } = item;

                        return (
                            <div
                                key={index}
                                className={mergeClassNames(
                                    BulmaCSS.content,
                                    Styles.avoidBreakingOnPrint,
                                )}
                            >
                                <div
                                    className={mergeClassNames(
                                        BulmaCSS.level,
                                        BulmaCSS['is-marginless'],
                                        BulmaCSS['is-paddingless'],
                                    )}
                                >
                                    <h5
                                        className={mergeClassNames(
                                            BulmaCSS.title,
                                            BulmaCSS['is-marginless'],
                                            BulmaCSS['level-left'],
                                            BulmaCSS['is-size-5'],
                                        )}
                                    >
                                        {title}
                                    </h5>
                                    <span className={mergeClassNames(BulmaCSS['level-right'])}>
                                        {rightSide}
                                    </span>
                                </div>
                                <h6
                                    className={mergeClassNames(
                                        BulmaCSS.subtitle,
                                        Styles.companyTitle,
                                        BulmaCSS['is-size-6'],
                                    )}
                                >
                                    {authorityWebSite ? (
                                        <a
                                            rel="noreferrer"
                                            href={getFixedUrl(authorityWebSite)}
                                            target="_blank"
                                        >
                                            {authority}
                                        </a>
                                    ) : (
                                        authority
                                    )}
                                </h6>
                                {authorityMeta ? (
                                    <span
                                        className={mergeClassNames(Styles.companyMeta)}
                                    >{`(${authorityMeta})`}</span>
                                ) : null}
                                <div>
                                    {descriptionTags && (
                                        <div className={Styles.descriptionTags}>
                                            <PureTagList
                                                tags={descriptionTags}
                                                tagClass="is-info"
                                                size="normal"
                                            />
                                        </div>
                                    )}
                                    <Description text={description} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Section>
        );
    }
}
