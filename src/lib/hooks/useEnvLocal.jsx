'use client';

import { useEffect, useState } from 'react';
import { getEnvByAltName, getPublicEnv } from '@/lib/helpers/getEnv';

export const useEnvLocal = (name) => {
    const [envData, setEnvData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            if (!!name) {
                const data = await getEnvByAltName(name);
                setEnvData(data);
            } else {
                const data = await getPublicEnv();
                setEnvData(data);
            }
        };

        fetchData();
    }, [name]);

    return envData || {};
};
