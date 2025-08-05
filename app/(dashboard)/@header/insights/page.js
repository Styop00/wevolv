'use client'

import PageHeader from "@/components/Dashboard/PageHeader/PageHeader";
import HeaderLeftBox from "@/components/Dashboard/PageHeader/HeaderLeftBox/HeaderLeftBox";

const Page = () => {
    return (
        <PageHeader>
            <HeaderLeftBox title="Insights">
                Discover insights about predefined countries and view contributions from the Wevolv network. Add your
                own insights or enrich existing ones with key information and media for a broader perspective.
            </HeaderLeftBox>
        </PageHeader>
    );
};

export default Page;