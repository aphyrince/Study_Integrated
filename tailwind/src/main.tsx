import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './global.css';

import DataReactPage from './고수들의사용법/3_dataReact.tsx';
import ArbitraryVariantsPage from './고수들의사용법/4_임의변형.tsx';
import ResponsivePage from './고수들의사용법/5.반응형.tsx';
import ThemePage from './고수들의사용법/6_@theme사용.tsx';
import VariantPatternPage from './고수들의사용법/7_Variant패턴.tsx';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <div className='w-dvw h-dvh p-4 flex items-center justify-center'>
            <VariantPatternPage />
        </div>
    </StrictMode>,
);
