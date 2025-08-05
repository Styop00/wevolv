'use client'

import PageHeader from "@/components/Dashboard/PageHeader/PageHeader";
import HeaderLeftBox from "@/components/Dashboard/PageHeader/HeaderLeftBox/HeaderLeftBox";

const Page = () => {
    return (
        <PageHeader>
            <HeaderLeftBox title="Subscriptions">
                Create and customize different packages, set their terms, and offer flexibility for your clients. Add
                new packages or update existing terms to tailor the experience to your needs.
            </HeaderLeftBox>
        </PageHeader>
    );
};

export default Page;