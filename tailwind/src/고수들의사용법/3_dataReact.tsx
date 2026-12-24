import { useState } from 'react';

const DataReactPage = () => {
    const [isActive, setIsActive] = useState(false);

    return (
        <div>
            <div
                data-active={isActive}
                className='rounded-lg border p-4 data-[active=true]:border-blue-500
            data-[active=true]:bg-blue-50'
            >
                Content
            </div>
            <button onClick={() => setIsActive((prev) => !prev)} className='border p-2 rounded-xl'>
                button
            </button>
        </div>
    );
};

export default DataReactPage;
