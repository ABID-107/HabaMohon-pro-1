import React from 'react';
import styles from '@/app/portfolio/page.module.css';

const PageLayout = ({ children }) => {

    return (
        <div>
            <div>
                <h1 className={styles.bold}>Our work</h1>
            </div>
            {children}
        </div>
    );
};

export default PageLayout;