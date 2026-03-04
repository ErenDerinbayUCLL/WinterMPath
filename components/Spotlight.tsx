import {Button, Group, Stack, Text, Box, Image, Modal} from "@mantine/core";

export const Spotlight = () => {
    return (
        <Stack gap={64} p={12}>
            <Group justify="space-around">
                <Stack align="center">
                    <Text>1: Download the app</Text>
                    <Image src={"steps/qr.png"} alt="qr" h={128} w={128}/>
                </Stack>

                <Stack align="center">
                    <Text>2: Choose a nickname</Text>
                    <Image src={"steps/set-up-app-1.png"} alt="qr" h={128} w={"auto"}/>
                </Stack>

                <Stack align="center" justify="space-around">
                    <Text>3: Accept the terms</Text>
                    <Image src={"steps/set-up-app-2.png"} alt="qr" h={128} w={"auto"}/>
                </Stack>
            </Group>

            <Group justify="space-around">
                <Stack align="center">
                    <Text>4: Search for "Winter is coming" and confirm...</Text>
                    <Image src={"steps/set-up-app-3.png"} alt="qr" h={128} w={"auto"}/>
                </Stack>

                <Stack align="center">
                    <Text>...or do this step later:</Text>
                    <Image src={"steps/set-up-app-4.png"} alt="qr" h={128} w={"auto"}/>
                </Stack>
            </Group>
        </Stack>
    );
};

export default Spotlight;