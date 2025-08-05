'use client'

import PageHeader from "@/components/Dashboard/PageHeader/PageHeader";
import HeaderLeftBox from "@/components/Dashboard/PageHeader/HeaderLeftBox/HeaderLeftBox";

const Page = () => {
    return (
        <PageHeader>
            <HeaderLeftBox title="Clients">
                Search for athletes in the database to connect with your company. Quickly
                request to join if they are already listed, or send an invite to new athletes.
            </HeaderLeftBox>
        </PageHeader>
    );
};

export default Page;