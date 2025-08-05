'use client'

import {useMemo, useState} from "react";
import {TabButton, TabButtonsWrapper, TabsStyled, TabsWrapper} from "@/components/UI/Tabs/Tabs.styled";

const Tabs = ({tabs, defaultActiveKey}) => {
    const [activeKey, setActiveKey] = useState(defaultActiveKey || tabs[0].key);

    const activeTab = useMemo(() => {
        return tabs.find(({ key }) => key === activeKey);
    }, [activeKey, tabs]);

    if (!activeTab) return null;

    return (
        <TabsStyled>
            <TabsWrapper>
                <TabButtonsWrapper>
                    {
                        tabs.map((tab) => (
                            <TabButton key={tab?.key} onClick={() => setActiveKey(tab?.key)} $isActive={tab.key === activeKey}>
                                {tab.label}
                            </TabButton>
                        ))
                    }
                </TabButtonsWrapper>
                {
                    activeTab.action ? activeTab.action : null
                }
            </TabsWrapper>
            {
                activeTab.content
            }

        </TabsStyled>
    );
};

export default Tabs;