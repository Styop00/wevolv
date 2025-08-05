'use client'

import PageHeader from "@/components/Dashboard/PageHeader/PageHeader";
import HeaderLeftBox from "@/components/Dashboard/PageHeader/HeaderLeftBox/HeaderLeftBox";

const Page = () => {
    return (
        <PageHeader>
            <HeaderLeftBox title="Client Services">
                Manage and showcase the services and programs you offer. Add new services with all the necessary details
                to ensure your clients have a clear and engaging experience.
            </HeaderLeftBox>
        </PageHeader>
    );
};

export default Page;