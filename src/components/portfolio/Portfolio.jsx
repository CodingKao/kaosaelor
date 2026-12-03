import React from 'react'
import './portfolio.css'
import { BsCloud } from 'react-icons/bs'
import KaometrxLogo from '../../assets/kaometrx-logo.png'
import WokProfitLogo from '../../assets/wok-profit-logo.png'
import KidCreatoLogo from '../../assets/kidcreato-logo.svg'
import DateNight from '../../assets/date-night.png'
import cyclistic from '../../assets/cyclistic-capstone.png'
import combototal from '../../assets/combototal.png'
import catering from '../../assets/catering-event-predicted-vs-actual.png'

const groups = [
  {
    title: 'Cloud Infrastructure & Business Systems',
    projects: [
      {
        id: 'erpnext',
        title: 'ERPNext Project',
        placeholder: true,
      },
      {
        id: 'aws-cost',
        title: 'AWS Cloud Cost Management',
        placeholder: true,
      },
      {
        id: 'cloud-finance',
        title: 'Cloud Financial Management',
        placeholder: true,
      },
    ],
  },
  {
    title: 'Financial Intelligence & Data Analytics',
    projects: [
      {
        id: 'catering',
        image: catering,
        title: 'Catering Revenue Predictor',
        code: 'https://github.com/CodingKao/event-revenue-predictor',
        demo: 'https://github.com/CodingKao/event-revenue-predictor/blob/main/Predicting-Catering-Revenue.ipynb',
        summary: 'This project fits an OLS regression in Python on 500 synthetic catering observations. Revenue was simulated from guest count, event type, and menu tier, with add-ons and random noise. Guest count, event type, and menu tier explain most of the variation. Season was tested and had no effect, which matches the simulation because season was never used to calculate revenue. The fit is strong on this generated data (R² about 0.83), and the coefficients describe that formula rather than live event quotes.',
        tech: 'Jupyter Notebook, Python, VS Code, Pandas, NumPy, Statsmodels, Scikit-learn, Matplotlib, and Seaborn',
      },
      {
        id: 'cyclistic',
        image: cyclistic,
        title: 'Cyclistic Analysis',
        code: 'https://github.com/CodingKao/cyclistic_analysis',
        demo: 'https://rpubs.com/Codingkao/cyclistic-analysis',
        summary: 'Conducted a comprehensive data analysis to explore the distinct usage patterns of annual members and casual riders in Cyclistic bike-sharing. Leveraging powerful tools such as R Studio and Excel spreadsheets, I uncovered valuable insights that have the potential to shape future marketing strategies.',
        tech: 'R, R Studio, R Markdown, Rpubs, and Excel spreadsheets',
      },
    ],
  },
  {
    title: 'Web Development & AI',
    projects: [
      {
        id: 'date-night',
        image: DateNight,
        title: 'Date Night Planner',
        code: 'https://github.com/Date-Planner',
        demo: 'https://github.com/Date-Planner',
        summary: 'An app that allows users to plan their next date night with staying-in or going-out options. With a sleek and intuitive mobile theme, Date Night Planner ensures a user-friendly experience for effortless date night planning.',
        tech: 'JavaScript, HTML, CSS, Node.js, React, react-icons, ExpressJS, Mongoose, MongoDB, Auth0, and Netlify.',
      },
      {
        id: 'combination',
        image: combototal,
        title: 'Combination Finder',
        code: 'https://github.com/CodingKao/subsetTotal',
        demo: 'https://subsettotal.netlify.app/',
        summary: 'Combination Finder is an application that takes in a set of numbers and a target total, then finds the combination of numbers that adds up to the given total. This can be useful in various scenarios, such as identifying a subset of expenses that matches a budget or finding a combination of items with a specific cost.',
        tech: 'JavaScript, HTML, CSS, Netlify',
      },
    ],
  },
]

const ventures = [
  {
    id: 'kaometrx',
    logo: KaometrxLogo,
    title: 'Kaometrx',
    url: 'https://www.kaometrx.com',
    subtitle: 'Restaurant technology and SaaS',
    summary: 'Kaometrx is a restaurant technology venture focused on digital storefronts, direct online ordering, and customer engagement. The platform is being developed using a multi-tenant SaaS architecture to help independent restaurants establish and manage their digital presence.',
    focus: 'SaaS development, database architecture, API integration, and business process automation.',
  },
  {
    id: 'wok-profit',
    logo: WokProfitLogo,
    plate: true,
    title: 'Wok Profit',
    url: 'https://www.wokprofit.com',
    subtitle: 'Restaurant financial management',
    summary: 'Wok Profit is a restaurant financial management and profit optimization business designed to help independent restaurant owners better understand their financial performance, control operating costs, and improve profitability.',
    focus: 'Financial analysis, cost optimization, financial reporting, business intelligence, and operational efficiency.',
  },
  {
    id: 'kidcreato',
    logo: KidCreatoLogo,
    title: 'KidCreato',
    url: 'https://www.kidcreato.com',
    subtitle: 'Creative digital marketplace',
    summary: "KidCreato is a digital marketplace designed to showcase children's artwork and encourage creativity through an online platform.",
    focus: 'Marketplace development, product design, user experience, and digital commerce.',
  },
]

const Portfolio = () => {
  return (
    <>
      <section id='portfolio'>
        <h5>My Recent Work</h5>
        <h2>Portfolio</h2>

        <div className="container portfolio__groups">
          {
            groups.map(({ title, projects }) => (
              <div className="portfolio__group" key={title}>
                <h3>{title}</h3>
                <div className="portfolio__container">
                  {
                    projects.map((project) => (
                      <article key={project.id} className='portfolio__item'>
                        {
                          project.placeholder ? (
                            <div className="portfolio__placeholder">
                              <BsCloud />
                              <span>Coming soon</span>
                            </div>
                          ) : (
                            <div className="portfolio__item-image">
                              <img src={project.image} alt={project.title} />
                            </div>
                          )
                        }
                        <h3>{project.title}</h3>
                        {
                          project.placeholder ? (
                            <p>This project will be added here.</p>
                          ) : (
                            <>
                              <p><b>Summary:</b> {project.summary}</p>
                              <p><b>Technologies Used:</b><em> {project.tech}</em></p>
                              <div className="portfolio__item-cta">
                                <a href={project.code} className='btn' target='_blank' rel="noreferrer">Code</a>
                                <a href={project.demo} className='btn btn-primary' target='_blank' rel="noreferrer">Live Demo</a>
                              </div>
                            </>
                          )
                        }
                      </article>
                    ))
                  }
                </div>
              </div>
            ))
          }
        </div>
      </section>

      <section id='ventures'>
        <h2>Entrepreneurial Ventures</h2>

        <div className="container ventures__list">
          {
            ventures.map(({ id, logo, plate, title, url, subtitle, summary, focus }) => (
              <article key={id} className="venture">
                <div className="venture__header">
                  <img
                    className={plate ? 'venture__logo venture__logo--plate' : 'venture__logo'}
                    src={logo}
                    alt={`${title} logo`}
                  />
                  <a className="btn" href={url} target="_blank" rel="noreferrer">Visit site</a>
                </div>
                <div>
                  <h3>{title}</h3>
                  <p className="venture__subtitle">{subtitle}</p>
                  <p>{summary}</p>
                  <p className="venture__focus"><b>Focus areas:</b> {focus}</p>
                </div>
              </article>
            ))
          }
        </div>
      </section>
    </>
  )
}

export default Portfolio
