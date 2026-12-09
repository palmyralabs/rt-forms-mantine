import { IEndPoint, PalmyraStoreFactory } from "@palmyralabs/palmyra-wire";
import { ISaveForm, PalmyraNewForm } from "@palmyralabs/rt-forms";
import { Button, Group, Modal, SimpleGrid, Stack, Text } from "@mantine/core";
import { useMemo, useRef, useState } from "react";
import {
    MantineNumberField, MantineSelect, MantineServerLookup, MantineTextArea, MantineTextField,
    useUnsavedChangesGuard
} from "../../src/main";
import { DemoShell } from "./DemoShell";
import { DemoSection } from "./DemoSection";

const SampleModalForm = () => {
    const [opened, setOpened] = useState(false);
    const [baseUrl] = useState("/api/palmyra");
    const lookupEndPoint = "/userManagement";
    const storeFactory = useMemo(() => new PalmyraStoreFactory({ baseUrl }), [baseUrl]);
    const formRef = useRef<ISaveForm>(null);

    const endPoint: IEndPoint = { get: '1.json', query: '1.json', put: '1.json', post: '1.json' };

    const guard = useUnsavedChangesGuard(formRef, { captureOnMount: false });

    const openModal = () => {
        setOpened(true);
        guard.captureBaseline({});
    };

    const requestClose = () => {
        guard.confirm(() => setOpened(false));
    }

    const saveData = () => formRef.current?.saveData()
        .then((d: any) => { guard.markSaved(); setOpened(false); console.log('saved', d); })
        .catch((e: any) => console.error(e));

    const cols = { base: 1, sm: 2 };

    return (
        <DemoShell title="Modal Form"
            description="Form inside a Mantine Modal — click Save with empty required fields to trigger the tooltip error variant and confirm it renders above the modal"
            actions={<Button size="xs" onClick={openModal}>Open modal form</Button>}>

            <Text size="sm" c="dimmed">
                Use this tab to verify the error-variant tooltip is not hidden behind the modal.
                Type into a field, then Cancel / close — the unsaved-changes guard prompts before discarding.
            </Text>

            <Modal opened={opened} onClose={requestClose} title="New record" size="lg" centered>
                <PalmyraNewForm key={baseUrl} endPoint={endPoint}
                    storeFactory={storeFactory} ref={formRef} errorVariant="tooltip">
                    <DemoSection title="Details">
                        <SimpleGrid cols={cols} spacing="sm" verticalSpacing="xs">
                            <MantineTextField attribute="name" label="Name" placeholder="Full name" required
                                labelInfo="This label tooltip should also sit above the modal" />
                            <MantineNumberField attribute="population" label="Population" required />
                            <MantineSelect attribute="state" label="State" required clearable
                                options={{ 1: 'Tamil Nadu', 2: 'Kerala', 3: 'Maharastra', 4: 'Karnataka' }} />
                            <MantineServerLookup attribute="userLookup" label="User (ServerLookup)" required clearable
                                lookupOptions={{ labelAttribute: 'email', idAttribute: 'id' }}
                                queryOptions={{ endPoint: lookupEndPoint as any, labelAttribute: 'email', idAttribute: 'id' }} />
                            <MantineTextArea attribute="area" label="About" placeholder="Short description"
                                required autosize minRows={2} maxRows={6} />
                        </SimpleGrid>
                    </DemoSection>

                    <Group justify="flex-end" mt="md">
                        <Button size="xs" variant="default" onClick={requestClose}>Cancel</Button>
                        <Button size="xs" onClick={saveData}>Save</Button>
                    </Group>
                </PalmyraNewForm>
            </Modal>
        </DemoShell>
    );
};

export { SampleModalForm };
