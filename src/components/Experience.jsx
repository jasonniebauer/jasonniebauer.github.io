import UniversityofArkansasLogo from '/src/assets/university_of_arkansas_sam_m_walton_college_of_business_logo.jpg'
import SavantWealthAdvisorsLogo from '/src/assets/savant-wealth-management-logo.jpg'
import CryptoMiningEngineerLogo from '/src/assets/crypto-mining-engineer-logo.png'
import ShellBlackLogo from '/src/assets/shellblack_com_llc_logo.jpg'
import AGMSLogo from '/src/assets/agms-logo.png';
import DeveloperLogo from '/src/assets/developer-logo.jpg';

const Experience = () => {
    const myWorkExperience = [
        {
            company: 'University of Arkansas',
            companyLogo: UniversityofArkansasLogo,
            role: 'Salesforce Administrator & Data Analyst IV',
            startDate: 'Apr 2026',
            endDate: 'Present',
            id: 0
        },
        {
            company: 'University of Arkansas',
            companyLogo: UniversityofArkansasLogo,
            role: 'Salesforce Administrator & Data Analyst II',
            startDate: 'Sep 2023',
            endDate: 'Apr 2026',
            id: 1
        },
        {
            company: 'Exencial Wealth Advisors',
            acquired: 'Savant Wealth Management',
            companyLogo: SavantWealthAdvisorsLogo,
            role: 'Project Manager & Sr. Salesforce Administrator',
            startDate: 'Jun 2021',
            endDate: 'Jan 2023',
            id: 2
        },
        {
            company: 'Exencial Wealth Advisors',
            acquired: 'Savant Wealth Management',
            companyLogo: SavantWealthAdvisorsLogo,
            role: 'Platform Services Developer',
            startDate: 'Feb 2020',
            endDate: 'May 2021',
            id: 3
        },
        {
            company: 'Exencial Wealth Advisors',
            acquired: 'Savant Wealth Management',
            companyLogo: SavantWealthAdvisorsLogo,
            role: 'Full Stack Web Developer',
            startDate: 'Feb 2019',
            endDate: 'Jan 2020',
            id: 4
        },
        {
            company: 'Small-Scale Cryptocurrency Mining Farm',
            companyLogo: CryptoMiningEngineerLogo,
            role: 'Crypto Mining Engineer',
            startDate: 'Oct 2017',
            endDate: 'Jan 2019',
            id: 5
        },
        {
            company: 'ShellBlack.com',
            companyLogo: ShellBlackLogo,
            role: 'Salesforce Consulant: Financial Services',
            startDate: 'Jun 2017',
            endDate: 'Sep 2017',
            id: 6
        },
        {
            company: 'AGMS Payment Processing',
            companyLogo: AGMSLogo,
            role: 'Full Stack Engineer',
            startDate: 'Oct 2013',
            endDate: 'Oct 2016',
            id: 7
        },
        {
            company: 'Independent Contractor',
            companyLogo: DeveloperLogo,
            role: 'Full Stack Developer',
            startDate: 'Apr 2012',
            endDate: 'Oct 2013',
            id: 8
        },
        {
            company: 'Independent Contractor',
            companyLogo: DeveloperLogo,
            role: 'Frontend Developer',
            startDate: 'May 2011',
            endDate: 'Apr 2012',
            id: 9
        },
    ];

    const workExperience = myWorkExperience.map(experience =>
        <li key={experience.id}>
            <img src={experience.companyLogo} className="work-experience-company-logo" />
            <div className="work-experience-inner-wrapper">
                <div className="work-experience-company-and-date">
                    <p className="work-experience-company">{experience.company}
                        {experience.acquired && (
                        <>
                            <br />
                            <span className="work-experience-company-small">
                                Acquired by {experience.acquired}
                            </span>
                        </>
                        )}
                    </p>
                    <p className="work-experience-dates">{experience.startDate} - {experience.endDate}</p>
                </div>
                <p className="work-experience-role">{experience.role}</p>
            </div>
        </li>
    );

    return (
        <section id="experience">
            <h3 className="work-experience-headline">Work Experience</h3>
            <ul className="work-experience">{workExperience}</ul>
        </section>
    );
}

export default Experience;