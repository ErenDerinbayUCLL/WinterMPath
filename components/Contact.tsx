import {Stack, Text, Box, Group, Button} from "@mantine/core";
import {LucideMail, LucideArrowRight} from "lucide-react";

interface ContactProps {
    setSpotlightOpen: (value: (((prevState: boolean) => boolean) | boolean)) => void
}

export const Contact = ({setSpotlightOpen}: ContactProps) => {
    return (
        <Stack
            align="center"
            justify="center"
            gap={0}
            bg="blue.9"
            style={{position: "relative", overflow: "hidden"}}
        >
            <Stack align="center" gap={40} p={60} style={{zIndex: 1, maxWidth: 720}}>
                {/* Label */}
                <Group gap={10} align="center">
                    <Box style={{width: 28, height: 1, backgroundColor: "#5594de"}}/>
                    <Text
                        size="xs"
                        c="blue.4"
                        fw={500}
                        style={{letterSpacing: "0.14em", textTransform: "uppercase"}}
                    >
                        Get involved
                    </Text>
                    <Box style={{width: 28, height: 1, backgroundColor: "#5594de"}}/>
                </Group>

                {/* Hero headline */}
                <Stack gap={0} align="center">
                    <Text
                        fz={64}
                        fw={700}
                        c="white"
                        ta="center"
                        style={{
                            fontFamily: "'Georgia', serif",
                            lineHeight: 0.95,
                            letterSpacing: -2,
                        }}
                    >
                        Belgium needs
                    </Text>
                    <Text
                        fz={64}
                        fw={700}
                        fs="italic"
                        c="blue.4"
                        ta="center"
                        style={{
                            fontFamily: "'Georgia', serif",
                            lineHeight: 0.95,
                            letterSpacing: -2,
                        }}
                    >
                        your voice.
                    </Text>
                </Stack>

                {/* Subtext */}
                <Text c="white" ta="center" lh={1.75} size="sm" w={500}>
                    If you live in Flanders and want to contribute to science while tracking your own wellbeing, join
                    our year-long study. Takes just a few minutes each day via the{" "}
                    <Text span c="blue.3" fw={600}>m-Path</Text> app.
                </Text>

                {/* Call to action */}
                <Group gap={16}>
                    <Button
                        size="md"
                        color="blue.5"
                        fw={400}
                        rightSection={<LucideArrowRight size={15}/>}
                        style={{letterSpacing: "0.06em"}}
                        onClick={() => setSpotlightOpen(true)}
                    >
                        JOIN THE STUDY
                    </Button>

                    {/* Email pill */}
                    <Group
                        gap={8}
                        align="center"
                        px={20}
                        py={10}
                        style={{
                            border: "1px solid #1d6ab1",
                            borderRadius: 6,
                            backgroundColor: "rgba(14, 59, 93, 0.4)",
                        }}
                    >
                        <LucideMail size={14} color="#79abE5"/>
                        <Text
                            size="sm"
                            c="blue.3"
                            style={{fontFamily: "monospace", letterSpacing: "0.02em"}}
                        >
                            winter-is-coming@kuleuven.be
                        </Text>
                    </Group>
                </Group>

                {/* Footer note */}
                <Text size="xs" c="lightBlue.6" ta="center">
                    Journalists, researchers, and prospective participants all welcome.
                </Text>
            </Stack>
        </Stack>
    );
};

export default Contact;