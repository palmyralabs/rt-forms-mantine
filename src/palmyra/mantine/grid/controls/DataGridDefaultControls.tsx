import { DataGridPluginOptions } from "@palmyralabs/rt-forms";
import { NewButton } from "./ActionButton";
import { ColumnChooserButton } from "./ColumnChooserButton";
import { ExportDataButton } from "./ExportDataButton";
import { FilterButton } from "./FilterButton";
import { QuickSearch } from "./QuickSearch";
import { IDataGridDefaultControlConfig } from "./types";

const DataGridDefaultControls = (props: DataGridPluginOptions) => {

    const { getPluginOptions, ...o } = props;
    const pluginOptions: IDataGridDefaultControlConfig = getPluginOptions ? getPluginOptions() : {};

    const columnChooser = pluginOptions.columnChooser || {};
    const showColumnChooser = columnChooser.visible !== false
        && Array.isArray(o.columns) && o.columns.length > 0;
    const filterCfg = pluginOptions.filter || {};
    const showFilter = filterCfg.visible !== false;
    const FilterLet: any = pluginOptions?.filterField;

    return (<>
        {o.quickSearch && (
            <QuickSearch
                width="200"
                queryRef={o.queryRef}
                columns={o.columns}
                {...pluginOptions.quickSearch}
                attribute={typeof o.quickSearch === 'string' ? o.quickSearch : undefined}
                filterController={(o as any).filterController}
            />
        )}

        {FilterLet && (
            <div className="flex items-center gap-1.5">
                {FilterLet}
            </div>
        )}

        {showFilter && (
            <FilterButton
                {...o}
                getPluginOptions={getPluginOptions}
                indicatorProps={pluginOptions?.filter?.indicator}
            />
        )}

        {showColumnChooser && (
            <ColumnChooserButton
                columns={o.columns}
                tableRef={(o as any).tableRef}
                title={columnChooser.title}
                ungroupedLabel={columnChooser.ungroupedLabel}
                width={columnChooser.width} />
        )}

        <NewButton
            label="Add"
            topic={o.topic}
            {...pluginOptions.add}
        />

        <ExportDataButton
            queryRef={o.queryRef}
            {...pluginOptions.export}
            exportOption={{ csv: 'CSV' }}
            visible={pluginOptions.export?.visible}
            disabled={pluginOptions.export?.disabled}
        />
    </>);
}

export { DataGridDefaultControls };
