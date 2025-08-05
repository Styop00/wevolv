'use client'

import PageHeader from "@/components/Dashboard/PageHeader/PageHeader";
import HeaderLeftBox from "@/components/Dashboard/PageHeader/HeaderLeftBox/HeaderLeftBox";

const Page = () => {
    return (
        <PageHeader>
            <HeaderLeftBox title="Feed Management">
                Manage your content with ease—create posts, ask engaging questions, and organize events to connect with
                your clients effectively.
            </HeaderLeftBox>
        </PageHeader>
    );
};

export default Page;