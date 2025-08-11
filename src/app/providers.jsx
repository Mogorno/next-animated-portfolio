import { WindowSizeProvider } from '@/lib/context/WindowSizeContext';
import { PageDirectionProvider } from '@/lib/context/PageDirectionContext';
import { PageScrollProvider } from '@/lib/context/PageScrollContext';
import { BackgroundProvider } from '@/lib/context/BackgroundContext';
import { PageTransitionProvider } from '@/lib/context/PageTransitionContext';
import { MainContainerRefProvider } from '@/lib/context/MainContainerRefContext';

export function Providers({ children }) {
    return (
        <WindowSizeProvider>
            <MainContainerRefProvider>
                <PageDirectionProvider>
                    <PageScrollProvider>
                        <BackgroundProvider>
                            <PageTransitionProvider>
                                {children}
                            </PageTransitionProvider>
                        </BackgroundProvider>
                    </PageScrollProvider>
                </PageDirectionProvider>
            </MainContainerRefProvider>
        </WindowSizeProvider>
    );
}
