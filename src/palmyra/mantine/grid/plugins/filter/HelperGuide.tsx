import { TbInfoCircle } from "react-icons/tb"

const HelperGuide = () => {
    const HelperData = {
        title: "Filter Syntax",
        subtitle: "Type these directly into any column header input field to narrow data",
        notes: "The filter input for each column must not exceed the maximum allowed limit of 7,000 characters. Please reduce the input length to stay within this limit.",
        categories: [
            {
                type: "Text Searches",
                items: [
                    {
                        action: "Exact Search",
                        syntax: "Full sentence",
                        example: "Gate Steel",
                        output: "Returns exact string matches only"
                    },
                    {
                        action: "Partial Search",
                        syntax: "*keyword*",
                        example: "*pip*",
                        output: "Matches strings containing text (e.g., 'pipeline')"
                    }
                ]
            },
            {
                type: "Null & Empty Checks",
                items: [
                    {
                        action: "Empty Cells",
                        syntax: "@null",
                        example: "@null",
                        output: "Isolates blank cells (col IS NULL)"
                    },
                    {
                        action: "Filled Cells",
                        syntax: "!null",
                        example: "!null",
                        output: "Isolates populated cells (col IS NOT NULL)"
                    }
                ]
            }
        ]
    }

    return <div className="filter-guide">
        <div className="filter-guide-header">
            <div>
                <h3>{HelperData.title}</h3>
                <p>{HelperData.subtitle}</p>
            </div>
            <span className="filter-guide-badge">
                Case-Insensitive
            </span>
        </div>
        {HelperData.notes && (
            <div className="filter-guide-note">
                <TbInfoCircle size={19} />
                <span>{HelperData.notes}</span>
            </div>
        )}
        <div className="filter-guide-grid">
            {HelperData.categories?.map((cat: any, idx: number) => (
                <div className="filter-guide-category" key={idx}>
                    <h4>{cat.type}</h4>
                    <div className="filter-guide-items">
                        {cat.items.map((item: any, itemIdx: number) => (
                            <div className="filter-guide-item" key={itemIdx}>
                                <div className="filter-guide-item-header">
                                    <span>{item.action}</span>
                                    <code>{item.syntax}</code>
                                </div>
                                <div className="filter-guide-example">
                                    <div>
                                        <span>Example:</span>
                                        <code>{item.example}</code>
                                    </div>
                                    <p>{item.output}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </div>

}

export { HelperGuide }