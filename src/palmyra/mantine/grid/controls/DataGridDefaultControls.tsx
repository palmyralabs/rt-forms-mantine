import { DataGridPluginOptions } from "@palmyralabs/rt-forms";
import { NewButton } from "./ActionButton";
import { ColumnChooserButton } from "./ColumnChooserButton";
import { DensityButton } from "./DensityButton";
import { ExportDataButton } from "./ExportDataButton";
import { FilterButton } from "./FilterButton";
import { QuickSearch } from "./QuickSearch";
import { DensityMode, IDataGridDefaultControlConfig } from "./types";

const DataGridDefaultControls = (props: DataGridPluginOptions) => {

    const { getPluginOptions } = props;
    const o = props;
    const pluginOptions: IDataGridDefaultControlConfig = getPluginOptions ? getPluginOptions() : {};

    const columnChooser = pluginOptions.columnChooser || {};
    const showColumnChooser = columnChooser.visible !== false
        && Array.isArray(o.columns) && o.columns.length > 0;
    const filterCfg = pluginOptions.filter || {};
    const showFilter = filterCfg.visible !== false;
    const FilterLet: any = pluginOptions?.filterField;

    const densityCfg = pluginOptions.density || {};
    const showDensity = densityCfg.visible === true
        && typeof (o as any).setDensity === 'function';

    return (<>
        {(o.quickSearch || pluginOptions.quickSearch?.visible) && (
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
            <FilterButton {...o} />
        )}

        {showColumnChooser && (
            <ColumnChooserButton
                columns={o.columns}
                tableRef={(o as any).tableRef}
                title={columnChooser.title}
                ungroupedLabel={columnChooser.ungroupedLabel}
                width={columnChooser.width} />
        )}

        {showDensity && (
            <DensityButton
                density={(o as any).density as DensityMode}
                setDensity={(o as any).setDensity}
                title={densityCfg.title}
                disabled={densityCfg.disabled} />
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
