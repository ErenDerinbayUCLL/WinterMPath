import {Button, Group, Stack, Text, Box, Image} from "@mantine/core";

interface SplashProps {
    setSpotlightOpen: (value: (((prevState: boolean) => boolean) | boolean)) => void
}

export const Splash = ({setSpotlightOpen}: SplashProps) => {
    return (
        <Group p={64} justify="space-around" align="center" style={{borderBottom: "1px solid #d0e4f7"}}
               bg="lightBlue.2">
            <Stack w={"50%"}>
                <Stack gap={0}>
                    <Text fz="100" c="blue"
                          style={{
                              fontFamily: "'Georgia', serif",
                              fontWeight: 900,
                              lineHeight: 0.9,
                          }}
                    >
                        Winter
                    </Text>
                    <Text
                        fz="100" fw={700} fs="italic" c="blue.9"
                        style={{
                            fontFamily: "'Georgia', serif",
                            lineHeight: 0.95,
                        }}
                    >
                        is coming.
                    </Text>
                </Stack>

                <Text w={800}>
                    Europe is facing inflation, war, and an energy crisis. We&#39;re tracking the mental well-being of
                    Flemish citizens through daily surveys, which helps us understand how uncertainty shapes the human
                    mind.
                </Text>
                <Group>
                    <Button color="blue" fw={300} onClick={() => setSpotlightOpen(true)}>JOIN THE STUDY</Button>
                    <Button variant="outline" color="gray" c="dark" fw={300}>VIEW LIVE DATA</Button>
                </Group>
            </Stack>

            <Image src={"phone2-en.png"} alt={"phone2"} h={500} w={"auto"}/>
        </Group>
    );
};

export default Splash;