import Header from "../components/Header";
import Splash from "../components/Splash";
import Dashboard from "../components/Dashboard";
import Reasoning from "../components/Reasoning";
import Contact from "../components/Contact";
import {useState} from "react";
import Spotlight from "../components/Spotlight";
import {Modal, Text} from "@mantine/core";

export default function IndexPage() {
    const [spotlightOpen, setSpotlightOpen] = useState(false);

    return (
        <>
            <Header />

            <Modal
                opened={spotlightOpen}
                onClose={() => setSpotlightOpen(false)}
                withCloseButton={false}
                centered
                size="xl"
            >
                <Spotlight />
            </Modal>

            <Splash setSpotlightOpen={setSpotlightOpen} />
            {/*<Dashboard />*/}
            <Reasoning />
            <Contact setSpotlightOpen={setSpotlightOpen} />
        </>
    );
}
