"use client"
import {PropsWithChildren} from "react";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const QueryClientAppProvider = (props: PropsWithChildren) => {
    const queryClient = new QueryClient();
    return <QueryClientProvider client={queryClient}>
        {props.children}
    </QueryClientProvider>
}
export default QueryClientAppProvider;