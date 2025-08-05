'use client'

import PageHeader from "@/components/Dashboard/PageHeader/PageHeader";
import HeaderLeftBox from "@/components/Dashboard/PageHeader/HeaderLeftBox/HeaderLeftBox";

const Page = () => {
    return (
        <PageHeader>
            <HeaderLeftBox title="Representatives">
                Manage the individuals representing your company. Add, edit, or remove representatives, and provide
                their details to showcase the team behind your services.
            </HeaderLeftBox>
        </PageHeader>
    );
};

export default Page;