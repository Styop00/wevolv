'use client'

import PageHeader from "@/components/Dashboard/PageHeader/PageHeader";
import HeaderLeftBox from "@/components/Dashboard/PageHeader/HeaderLeftBox/HeaderLeftBox";

const Page = () => {
    return (
        <PageHeader>
            <HeaderLeftBox title="My Vault">
                Organize and manage your documents in one place. Create folders, store files, share resources with
                clients, and set up FAQs and free resources to provide easy access to essential information.
            </HeaderLeftBox>
        </PageHeader>
    );
};

export default Page;