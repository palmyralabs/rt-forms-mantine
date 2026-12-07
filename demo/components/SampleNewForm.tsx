import { IEndPoint, PalmyraStoreFactory } from "@palmyralabs/palmyra-wire";
import { ISaveForm, PalmyraNewForm } from "@palmyralabs/rt-forms";
import { Button, Group, SimpleGrid, Stack, Text, Textarea, TextInput } from "@mantine/core";
import { useMemo, useRef, useState } from "react";
import dayjs from "dayjs";

const AddUserForm = ({ data, setData }: any) => (
    <Stack gap="sm">
        <TextInput label="Name" value={data.displayName || ''} autoFocus
            onChange={(e) => setData({ ...data, displayName: e.currentTarget.value })} />
        <TextInput label="Email" value={data.email || ''}
            onChange={(e) => setData({ ...data, email: e.currentTarget.value })} />
    </Stack>
);

const AddUserForm1 = ({ data, setData }: any) => (
    <Stack gap="sm">
        <TextInput
            label="Name"
            value={data.name || ''}
            onChange={(e) =>
                setData({ ...data, name: e.currentTarget.value })
            }
        />

        <Textarea
            label="Description"
            value={data.description || ''}
            onChange={(e) =>
                setData({ ...data, description: e.currentTarget.value })
            }
            minRows={3}
            autosize
        />
    </Stack>
);
import {
    LookupSelect, MantineCurrencyField, MantineDateInput, MantineDatePickerInput,
    MantineDateTimePicker, MantineMultiSelect, MantineNumberField, MantinePasswordField,
    MantineRadioGroup, MantineSelect, MantineServerLookup, MantineSwitch,
    MantineTextArea, MantineTextField, MantineYearInput, SmartLookup
} from "../../src/main";
import { DemoShell } from "./DemoShell";
import { DemoSection } from "./DemoSection";
import { LookupConfig } from "./LookupConfig";
import { MantineSmartLookup } from "../../src/palmyra/mantine/form/MantineSmartLookup";

const SampleNewForm = () => {
    const [baseUrl, setBaseUrl] = useState("/api/palmyra");
    const [lookupEndPoint, setLookupEndPoint] = useState("/userManagement");

    const storeFactory = useMemo(() => new PalmyraStoreFactory({ baseUrl }), [baseUrl]);
    const formRef = useRef<ISaveForm>(null);

    const endPoint: IEndPoint = {
        get: '1.json', query: '1.json', put: '1.json', post: '1.json'
    };

    const logData = () => console.log(formRef.current?.getData());
    const saveData = () => formRef.current?.saveData()
        .then((d: any) => console.log('saved', d))
        .catch((e: any) => console.error(e));

    const actions = (
        <>
            <Button size="xs" variant="default" onClick={logData}>Log Data</Button>
            <Button size="xs" onClick={saveData}>Save</Button>
        </>
    );

    const cols = { base: 1, sm: 2, lg: 3 };

    return (
        <DemoShell title="New Form" description="Create record — every input field with grouped layout" actions={actions}>
            <LookupConfig baseUrl={baseUrl} endPoint={lookupEndPoint}
                onBaseUrl={setBaseUrl} onEndPoint={setLookupEndPoint} />

            <PalmyraNewForm key={baseUrl} endPoint={endPoint} 
             storeFactory={storeFactory} ref={formRef} errorVariant="text">
                <DemoSection title="Basic details">
                    <SimpleGrid cols={cols} spacing="sm" verticalSpacing="xs">
                        <MantineTextField attribute="name" label="Name" placeholder="Full name" required 
                            description="Enter the person's full legal name" />
                        <MantinePasswordField attribute="password" label="Password" placeholder="••••••"
                            labelInfo="Use a strong password"
                            showStrength capsLockWarning withConfirm
                            regExp={{ regex: /^(?=.*[A-Z])(?=.*\d).{8,}$/, errorMessage: 'Min 8 chars, 1 uppercase, 1 number' }} />
                        <MantineSwitch attribute="active" label="Active" options={{ True: true, False: false }}
                        labelInfo="sds" />
                        <MantineTextArea attribute="area" label="About" placeholder="Short description"
                            description="A brief bio" labelInfo="Shown on the profile page" required
                            autosize minRows={2} maxRows={6} maxLength={10} showCount/>
                    </SimpleGrid>
                </DemoSection>

                <DemoSection title="Numbers & money">
                    <SimpleGrid cols={cols} spacing="sm" verticalSpacing="xs">
                        <MantineNumberField attribute="population" label="Population" defaultValue={212} required errorVariant="tooltip"/>
                        <MantineCurrencyField attribute="amount" label="Payable amount (USD)" currency="CNY" />
                        <MantineCurrencyField attribute="amountInr" label="Payable amount (INR)" currency="INR" />
                    </SimpleGrid>
                </DemoSection>

                <DemoSection title="Choices">
                    <SimpleGrid cols={cols} spacing="sm" verticalSpacing="xs">
                        <MantineSelect attribute="state" required errorVariant="tooltip" label="State" clearable multiple
                            options={{ 1: 'Tamil Nadu', 2: 'Kerala', 3: 'Maharastra', 4: 'Karnataka' }} />
                        <MantineMultiSelect attribute="states" label="States" placeholder="Pick many"
                            options={{ 1: 'Tamil Nadu', 2: 'Kerala', 3: 'Maharastra', 4: 'Karnataka' }} />
                        <MantineRadioGroup attribute="gender" label="Gender" options={{ 1: 'Male', 0: 'Female' }} />
                    </SimpleGrid>
                </DemoSection>

                <DemoSection title="Date & time">
                    <SimpleGrid cols={cols} spacing="sm" verticalSpacing="xs">
                        <MantineDatePickerInput attribute="date" label="Date" valueFormat="DD-MM-YYYY"
                            minDate={new Date(2020, 0, 1)} maxDate={new Date()} type="range"
                            presets={[
                                { value: dayjs().format('YYYY-MM-DD'), label: 'Today' },
                                { value: dayjs().subtract(1, 'day').format('YYYY-MM-DD'), label: 'Yesterday' },
                                { value: dayjs().subtract(7, 'day').format('YYYY-MM-DD'), label: 'A week ago' }
                            ]} required errorVariant="tooltip"/>
                        <MantineDateInput attribute="dateInput" label="Date input" valueFormat="DD-MM-YYYY" />
                        <MantineDateTimePicker attribute="dateTime" label="Date time" valueFormat="DD-MM-YYYY hh:mm:ss" required errorVariant="tooltip"/>
                        <MantineYearInput attribute="year" label="Year" valueFormat="YYYY" serverPattern="YYYY" />
                    </SimpleGrid>
                </DemoSection>

                <DemoSection title="Lookups">
                    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm" verticalSpacing="xs">
                        <LookupSelect attribute="userId" label="User (LookupSelect)"
                            endPoint={lookupEndPoint} idAttribute="id" labelAttribute="email"
                            queryAttribute="email" searchable clearable fetchLimit={15}
                            nothingFoundMessage="No users found"
                            getOptionLabel={(d) => `${d.displayName} - ${d.email}`}
                            renderOption={(d) => (
                                <Text component="span" size="sm">
                                    <Text component="span" fw={600}>{d.displayName}</Text>{' '}
                                    <Text component="span" c="teal" size="xs">{d.email}</Text>
                                </Text>
                            )} required errorVariant="tooltip"
                            onChange={(id, record) => console.log('LookupSelect', id, record)} />

                        <MantineServerLookup attribute="userLookup" label="User (ServerLookup)"
                            lookupOptions={{ labelAttribute: 'email', idAttribute: 'id' }}
                            queryOptions={{ endPoint: lookupEndPoint as any, labelAttribute: 'email', idAttribute: 'id' }}
                            transformResult={(res: any) => { return res ?? res?.result ?? res?.data ?? res?.records ?? []; }}
                            getOptionLabel={(d) => `${d.displayName} - ${d.email}`}
                            renderOption={(d) => (
                                <Text component="span" size="sm">
                                    <Text component="span" fw={600}>{d.displayName}</Text>{' '}
                                    <Text component="span" c="grape" size="xs">{d.email}</Text>
                                </Text>
                            )} required errorVariant="tooltip"/>

                        {/* <SmartLookup attribute="smartUser" label="User (SmartLookup — add new)"
                            endPoint={lookupEndPoint} idAttribute="id" labelAttribute="email"
                            queryAttribute="email" searchable clearable fetchLimit={15}
                            getOptionLabel={(d) => `${d.displayName} - ${d.email}`}
                            addTitle={(t) => `Create "${t}"`}
                            // getCreatePayload={(data) => ({ displayName: data.displayName, email: data.email, loginName: data.email })}
                            renderAddForm={({ data, setData }) => (
                                <AddUserForm data={data} setData={setData} />
                            )}
                            createLabel="Save user" cancelLabel="Discard"
                            onSaveSuccess={(rec) => console.log('save success', rec)}
                            onSaveFailure={(e) => console.log('save failure', e?.message)}
                            onChange={(id, record) => console.log('SmartLookup', id, record)} /> */}


         <MantineSmartLookup
              attribute="name"
              label="User (SmartLookup — add new)"
              queryOptions={{
                endPoint: lookupEndPoint as any,
                labelAttribute: "name",
                idAttribute: "id",
              }}
              lookupOptions={{
                labelAttribute: "name",
                idAttribute: "id",
              }}
              // display="popover"
              // allowAdd={false}

              getOptionLabel={(d) => `${d?.name} - ${d.description}`}
              addTitle={(t) => `Create "${t}"`}
              getCreatedRecord={(res, data) => ({
                id: res?.id ?? res?.result?.id ?? "new-" + Date.now(),
                ...data,
              })}
              renderAddForm={({ data, setData }) => (
                <AddUserForm1 data={data} setData={setData} />
              )}
            //   onSave={(data, searchText) => {
            //     console.log("onSave", data, searchText);
            //     return Promise.resolve({ id: "new-" + Date.now(), ...data });
            //   }}
              // noOptionsLabel={(input) =>
              //     input ? `No customer found for "${input}"` : 'No customers available'
              // }
              createLabel="Save user"
              cancelLabel="Discard"
              onSaveSuccess={(rec) => console.log("save success", rec)}
              onSaveFailure={(e) => console.log("save failure", e?.message)}
              onChange={(id, record) => console.log("SmartLookup", id, record)}
            />

                    </SimpleGrid>
                </DemoSection>
            </PalmyraNewForm>
        </DemoShell>
    );
};

export { SampleNewForm };
