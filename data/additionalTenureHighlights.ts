import type { PMTenureHighlights } from './tenureHighlightsData';

export const additionalTenureHighlights: Record<number, PMTenureHighlights> = {
  35: {
    pmId: 35,
    pmName: 'Spencer Compton, 1st Earl of Wilmington',
    highlights: [
      { title: 'First Post-Walpole Administration', description: 'Presided over the immediate transition following Robert Walpole\'s 21-year premiership, establishing continuity in cabinet government.', yearOrSpan: '1742' },
      { title: 'War of the Austrian Succession', description: 'Supported King George II and Lord Carteret\'s continental intervention, including British troops at the Battle of Dettingen.', yearOrSpan: '1742–1743' },
      { title: 'Gin Act of 1743', description: 'Passed licensing reforms aiming to curb the London Gin Craze while raising excise revenue.', yearOrSpan: '1743' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George II', reignOrTerm: '1727–1760', roleTitle: 'King of Great Britain' }],
      usPresidents: [{ name: 'British Colonial Era', reignOrTerm: 'Pre-Independence', roleTitle: 'Thirteen British Colonies', badge: 'Colonial' }],
      frenchRulers: [{ name: 'Louis XV', reignOrTerm: '1715–1774', roleTitle: 'King of France' }],
    },
  },
  36: {
    pmId: 36,
    pmName: 'Henry Pelham',
    highlights: [
      { title: 'Defeat of the 1745 Jacobite Rising', description: 'Oversaw the suppression of Bonnie Prince Charlie\'s rebellion, culminating in the Battle of Culloden (1746).', yearOrSpan: '1745–1746' },
      { title: 'Treaty of Aix-la-Chapelle', description: 'Negotiated peace ending the War of the Austrian Succession and enabling sweeping national debt consolidation.', yearOrSpan: '1748' },
      { title: 'Calendar Act of 1751', description: 'Adopted the Gregorian calendar across Britain and its empire in 1752 and moved New Year\'s Day to 1 January.', yearOrSpan: '1751–1752' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George II', reignOrTerm: '1727–1760', roleTitle: 'King of Great Britain' }],
      usPresidents: [{ name: 'British Colonial Era', reignOrTerm: 'Pre-Independence', roleTitle: 'Thirteen British Colonies', badge: 'Colonial' }],
      frenchRulers: [{ name: 'Louis XV', reignOrTerm: '1715–1774', roleTitle: 'King of France' }],
    },
  },
  37: {
    pmId: 37,
    pmName: 'Thomas Pelham-Holles, 1st Duke of Newcastle',
    highlights: [
      { title: 'Outbreak of the Seven Years\' War', description: 'Faced the loss of Minorca in 1756 before returning in 1757 to forge the decisive Pitt–Newcastle wartime coalition.', yearOrSpan: '1756–1757' },
      { title: 'Annus Mirabilis of 1759', description: 'Financed global British victories at Quebec, Minden, Lagos, and Quiberon Bay while maintaining parliamentary stability.', yearOrSpan: '1759' },
      { title: 'Master of Whig Patronage', description: 'Sustained Whig dominance through unrivaled management of elections, peerages, and Treasury funding.', yearOrSpan: '1754–1762' },
    ],
    contemporaries: {
      ukMonarchs: [
        { name: 'George II', reignOrTerm: '1727–1760', roleTitle: 'King of Great Britain' },
        { name: 'George III', reignOrTerm: '1760–1820', roleTitle: 'King of Great Britain' },
      ],
      usPresidents: [{ name: 'British Colonial Era', reignOrTerm: 'Pre-Independence', roleTitle: 'French and Indian War', badge: 'Colonial' }],
      frenchRulers: [{ name: 'Louis XV', reignOrTerm: '1715–1774', roleTitle: 'King of France' }],
    },
  },
  38: {
    pmId: 38,
    pmName: 'William Cavendish, 4th Duke of Devonshire',
    highlights: [
      { title: 'Pitt–Devonshire Caretaker Ministry', description: 'Bridged the crisis after Newcastle\'s resignation so William Pitt the Elder could direct British war strategy.', yearOrSpan: '1756–1757' },
      { title: 'Militia Act of 1757', description: 'Reorganised domestic home defence forces across England and Wales to deter French invasion threats.', yearOrSpan: '1757' },
      { title: 'Trial of Admiral Byng', description: 'Confronted intense public controversy surrounding the court-martial and execution of Admiral John Byng after the fall of Minorca.', yearOrSpan: '1757' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George II', reignOrTerm: '1727–1760', roleTitle: 'King of Great Britain' }],
      usPresidents: [{ name: 'British Colonial Era', reignOrTerm: 'Pre-Independence', roleTitle: 'Seven Years\' War Era', badge: 'Colonial' }],
      frenchRulers: [{ name: 'Louis XV', reignOrTerm: '1715–1774', roleTitle: 'King of France' }],
    },
  },
  39: {
    pmId: 39,
    pmName: 'John Stuart, 3rd Earl of Bute',
    highlights: [
      { title: 'Treaty of Paris (1763)', description: 'Ended the Seven Years\' War, securing Canada, Florida, and major Indian territories for the British Empire.', yearOrSpan: '1763' },
      { title: 'First Scottish Prime Minister', description: 'Broke the decades-long Whig monopoly with George III\'s backing, provoking fierce anti-Scottish press satire.', yearOrSpan: '1762–1763' },
      { title: 'Cider Tax Controversy', description: 'Introduced an unpopular domestic excise on cider that sparked riots in the West Country and hastened his resignation.', yearOrSpan: '1763' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George III', reignOrTerm: '1760–1820', roleTitle: 'King of Great Britain' }],
      usPresidents: [{ name: 'British Colonial Era', reignOrTerm: 'Pre-Independence', roleTitle: 'Thirteen British Colonies', badge: 'Colonial' }],
      frenchRulers: [{ name: 'Louis XV', reignOrTerm: '1715–1774', roleTitle: 'King of France' }],
    },
  },
  40: {
    pmId: 40,
    pmName: 'George Grenville',
    highlights: [
      { title: 'Sugar Act & Currency Act', description: 'Tightened customs enforcement and colonial revenue laws to help pay for Britain\'s Seven Years\' War debts.', yearOrSpan: '1764' },
      { title: 'Stamp Act of 1765', description: 'Imposed the first direct British internal tax on the American colonies, triggering organized resistance across North America.', yearOrSpan: '1765' },
      { title: 'Prosecution of John Wilkes', description: 'Pursued radical MP John Wilkes over issue No. 45 of The North Briton, sparking landmark press-freedom and general-warrant rulings.', yearOrSpan: '1763–1764' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George III', reignOrTerm: '1760–1820', roleTitle: 'King of Great Britain' }],
      usPresidents: [{ name: 'British Colonial Era', reignOrTerm: 'Pre-Independence', roleTitle: 'Stamp Act Crisis', badge: 'Colonial' }],
      frenchRulers: [{ name: 'Louis XV', reignOrTerm: '1715–1774', roleTitle: 'King of France' }],
    },
  },
  41: {
    pmId: 41,
    pmName: 'Charles Watson-Wentworth, 2nd Marquess of Rockingham',
    highlights: [
      { title: 'Repeal of the Stamp Act', description: 'Defused the first major Anglo-American crisis by repealing the Stamp Act while affirming Parliament\'s legal authority in the Declaratory Act.', yearOrSpan: '1766' },
      { title: 'Economical Reform & Irish Legislative Independence', description: 'In his second ministry (1782), curtailed royal patronage via Crewe\'s and Clerke\'s Acts and granted legislative independence to the Irish Parliament.', yearOrSpan: '1782' },
      { title: 'Opening of American Peace Negotiations', description: 'Committed Britain to negotiating peace and recognising the independence of the United States before his sudden death.', yearOrSpan: '1782' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George III', reignOrTerm: '1760–1820', roleTitle: 'King of Great Britain' }],
      usPresidents: [{ name: 'British Colonial Era', reignOrTerm: 'Pre-Independence', roleTitle: 'Continental Congress (1782)', badge: 'Colonial' }],
      frenchRulers: [
        { name: 'Louis XV', reignOrTerm: '1715–1774', roleTitle: 'King of France' },
        { name: 'Louis XVI', reignOrTerm: '1774–1792', roleTitle: 'King of France' },
      ],
    },
  },
  42: {
    pmId: 42,
    pmName: 'Augustus FitzRoy, 3rd Duke of Grafton',
    highlights: [
      { title: 'Middlesex Election Crisis', description: 'Faced sustained radical agitation after Parliament repeatedly expelled elected MP John Wilkes.', yearOrSpan: '1768–1770' },
      { title: 'French Annexation of Corsica', description: 'Criticised for failing to prevent France from annexing Corsica, undermining confidence in British foreign policy.', yearOrSpan: '1768–1769' },
      { title: 'The Letters of Junius', description: 'Became the primary target of the famous anonymous political polemics signed "Junius", which eroded his cabinet\'s standing.', yearOrSpan: '1769–1770' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George III', reignOrTerm: '1760–1820', roleTitle: 'King of Great Britain' }],
      usPresidents: [{ name: 'British Colonial Era', reignOrTerm: 'Pre-Independence', roleTitle: 'Townshend Acts Period', badge: 'Colonial' }],
      frenchRulers: [{ name: 'Louis XV', reignOrTerm: '1715–1774', roleTitle: 'King of France' }],
    },
  },
  43: {
    pmId: 43,
    pmName: 'William Petty, 2nd Earl of Shelburne',
    highlights: [
      { title: 'Preliminary Treaty of Paris', description: 'Negotiated the generous preliminary peace settlement with the United States granting territory east of the Mississippi.', yearOrSpan: '1782–1783' },
      { title: 'Administrative & Free-Trade Vision', description: 'Championed Adam Smith\'s economic ideas and Treasury efficiency reforms, appointing 23-year-old William Pitt the Younger as Chancellor.', yearOrSpan: '1782–1783' },
      { title: 'Relief of Gibraltar', description: 'Oversaw the successful British defence and naval relief of Gibraltar against combined Franco-Spanish forces.', yearOrSpan: '1782' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George III', reignOrTerm: '1760–1820', roleTitle: 'King of Great Britain' }],
      usPresidents: [{ name: 'Articles of Confederation', reignOrTerm: '1781–1789', roleTitle: 'United States Congress', badge: 'Pre-Constitution' }],
      frenchRulers: [{ name: 'Louis XVI', reignOrTerm: '1774–1792', roleTitle: 'King of France' }],
    },
  },
  44: {
    pmId: 44,
    pmName: 'William Cavendish-Bentinck, 3rd Duke of Portland',
    highlights: [
      { title: 'Fox–North Coalition & Treaty of Paris', description: 'Presided over the final signing of the 1783 Treaty of Paris formally ending the American Revolutionary War.', yearOrSpan: '1783' },
      { title: 'East India Bill Constitutional Crisis', description: 'Dismissed by King George III after the Lords rejected Charles James Fox\'s East India Bill, paving the way for Pitt the Younger.', yearOrSpan: '1783' },
      { title: 'Peninsular War & Orders in Council', description: 'During his second ministry (1807–1809), ordered the Copenhagen expedition, backed Wellington in Iberia, and issued trade blockades against Napoleon.', yearOrSpan: '1807–1809' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George III', reignOrTerm: '1760–1820', roleTitle: 'King of the United Kingdom' }],
      usPresidents: [
        { name: 'Thomas Jefferson', reignOrTerm: '1801–1809', roleTitle: '3rd US President' },
        { name: 'James Madison', reignOrTerm: '1809–1817', roleTitle: '4th US President' },
      ],
      frenchRulers: [
        { name: 'Louis XVI', reignOrTerm: '1774–1792', roleTitle: 'King of France' },
        { name: 'Napoleon Bonaparte', reignOrTerm: '1804–1814', roleTitle: 'Emperor of the French' },
      ],
    },
  },
  45: {
    pmId: 45,
    pmName: 'Henry Addington',
    highlights: [
      { title: 'Treaty of Amiens', description: 'Negotiated the 1802 peace treaty with Napoleonic France, securing a 14-month respite during the French wars.', yearOrSpan: '1802' },
      { title: 'Reform of Income Tax', description: 'Introduced taxation at source under schedules in 1803, dramatically increasing revenue and laying the blueprint for modern UK income tax.', yearOrSpan: '1803' },
      { title: 'Anti-Invasion Preparations', description: 'Expanded the Volunteer militia to over 300,000 men and fortified the southern coast when war resumed in 1803.', yearOrSpan: '1803–1804' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George III', reignOrTerm: '1760–1820', roleTitle: 'King of the United Kingdom' }],
      usPresidents: [{ name: 'Thomas Jefferson', reignOrTerm: '1801–1809', roleTitle: '3rd US President' }],
      frenchRulers: [{ name: 'Napoleon Bonaparte', reignOrTerm: '1799–1814', roleTitle: 'First Consul of France' }],
    },
  },
  46: {
    pmId: 46,
    pmName: 'William Wyndham Grenville, 1st Baron Grenville',
    highlights: [
      { title: 'Abolition of the Slave Trade Act (1807)', description: 'Steered the historic legislation outlawing the transatlantic slave trade throughout the British Empire.', yearOrSpan: '1807' },
      { title: 'Ministry of All the Talents', description: 'United Foxite Whigs, Grenvillites, and Addingtonians into a broad national ministry after Pitt the Younger\'s death.', yearOrSpan: '1806–1807' },
      { title: 'Catholic Relief Resignation', description: 'Resigned on principle when George III demanded a pledge never to raise Catholic military emancipation again.', yearOrSpan: '1807' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George III', reignOrTerm: '1760–1820', roleTitle: 'King of the United Kingdom' }],
      usPresidents: [{ name: 'Thomas Jefferson', reignOrTerm: '1801–1809', roleTitle: '3rd US President' }],
      frenchRulers: [{ name: 'Napoleon Bonaparte', reignOrTerm: '1804–1814', roleTitle: 'Emperor of the French' }],
    },
  },
  47: {
    pmId: 47,
    pmName: 'George Canning',
    highlights: [
      { title: 'Liberal Tory–Whig Coalition', description: 'Formed a reform-minded coalition with moderate Whigs after ultra-Tories including Wellington and Peel refused to serve under him.', yearOrSpan: '1827' },
      { title: 'Treaty of London for Greek Independence', description: 'Aligned Britain with France and Russia to secure autonomy for Greece from the Ottoman Empire.', yearOrSpan: '1827' },
      { title: 'Sudden Death in Office', description: 'Fell gravely ill after catching a chill at the Duke of York\'s funeral and died in office after 119 days.', yearOrSpan: '1827' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George IV', reignOrTerm: '1820–1830', roleTitle: 'King of the United Kingdom' }],
      usPresidents: [{ name: 'John Quincy Adams', reignOrTerm: '1825–1829', roleTitle: '6th US President' }],
      frenchRulers: [{ name: 'Charles X', reignOrTerm: '1824–1830', roleTitle: 'King of France' }],
    },
  },
  48: {
    pmId: 48,
    pmName: 'Frederick John Robinson, 1st Viscount Goderich',
    highlights: [
      { title: 'Battle of Navarino', description: 'Saw an allied British–French–Russian fleet destroy the Ottoman–Egyptian navy, sealing Greek independence.', yearOrSpan: '1827' },
      { title: 'Cabinet Deadlock', description: 'Struggled to mediate bitter disputes between Whigs and Tories over patronage and finance committee appointments.', yearOrSpan: '1827–1828' },
      { title: 'Resignation Before Facing Parliament', description: 'Became the only non-deceased PM to resign before Parliament even assembled during his term, making way for the Duke of Wellington.', yearOrSpan: '1828' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George IV', reignOrTerm: '1820–1830', roleTitle: 'King of the United Kingdom' }],
      usPresidents: [{ name: 'John Quincy Adams', reignOrTerm: '1825–1829', roleTitle: '6th US President' }],
      frenchRulers: [{ name: 'Charles X', reignOrTerm: '1824–1830', roleTitle: 'King of France' }],
    },
  },
  49: {
    pmId: 49,
    pmName: 'John Russell, 1st Earl Russell',
    highlights: [
      { title: 'Irish Great Famine Response', description: 'Governed during the worst years of the Irish potato blight; reliance on strict laissez-faire policy left relief efforts severely inadequate.', yearOrSpan: '1846–1851' },
      { title: 'Ten Hours Act & Public Health Act', description: 'Passed landmark Victorian social laws limiting factory hours for women and children (1847) and creating the General Board of Health (1848).', yearOrSpan: '1847–1848' },
      { title: 'Repeal of the Navigation Acts', description: 'Dismantled centuries-old shipping monopolies in 1849, cementing Britain\'s transition to free trade.', yearOrSpan: '1849' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'Victoria', reignOrTerm: '1837–1901', roleTitle: 'Queen of the United Kingdom' }],
      usPresidents: [
        { name: 'James K. Polk', reignOrTerm: '1845–1849', roleTitle: '11th US President' },
        { name: 'Millard Fillmore', reignOrTerm: '1850–1853', roleTitle: '13th US President' },
        { name: 'Andrew Johnson', reignOrTerm: '1865–1869', roleTitle: '17th US President' },
      ],
      frenchRulers: [
        { name: 'Louis-Philippe I', reignOrTerm: '1830–1848', roleTitle: 'King of the French' },
        { name: 'Napoleon III', reignOrTerm: '1848–1870', roleTitle: 'President / Emperor of the French' },
      ],
    },
  },
  50: {
    pmId: 50,
    pmName: 'Edward Smith-Stanley, 14th Earl of Derby',
    highlights: [
      { title: 'Government of India Act (1858)', description: 'Transferred rule of India from the East India Company directly to the British Crown following the 1857 uprising.', yearOrSpan: '1858' },
      { title: 'Jews Relief Act (1858)', description: 'Enabled Jewish MPs to take their seats in the House of Commons without taking a Christian oath.', yearOrSpan: '1858' },
      { title: 'Second Reform Act (1867)', description: 'Called it a "leap in the dark" as he and Disraeli nearly doubled the electorate by enfranchising urban working-class men.', yearOrSpan: '1867' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'Victoria', reignOrTerm: '1837–1901', roleTitle: 'Queen of the United Kingdom' }],
      usPresidents: [
        { name: 'Millard Fillmore', reignOrTerm: '1850–1853', roleTitle: '13th US President' },
        { name: 'James Buchanan', reignOrTerm: '1857–1861', roleTitle: '15th US President' },
        { name: 'Andrew Johnson', reignOrTerm: '1865–1869', roleTitle: '17th US President' },
      ],
      frenchRulers: [{ name: 'Napoleon III', reignOrTerm: '1852–1870', roleTitle: 'Emperor of the French' }],
    },
  },
  51: {
    pmId: 51,
    pmName: 'George Hamilton-Gordon, 4th Earl of Aberdeen',
    highlights: [
      { title: 'Northcote–Trevelyan Civil Service Report', description: 'Commissioned the landmark 1854 blueprint for a meritocratic, exam-based British Civil Service.', yearOrSpan: '1854' },
      { title: 'Gladstone\'s 1853 Free-Trade Budget', description: 'Backed Chancellor William Gladstone\'s sweeping tariff reductions and fiscal reforms.', yearOrSpan: '1853' },
      { title: 'Crimean War Crisis', description: 'Drifted into war against Russia alongside France; resigned in 1855 after reports of severe supply failures during the Siege of Sevastopol.', yearOrSpan: '1854–1855' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'Victoria', reignOrTerm: '1837–1901', roleTitle: 'Queen of the United Kingdom' }],
      usPresidents: [{ name: 'Franklin Pierce', reignOrTerm: '1853–1857', roleTitle: '14th US President' }],
      frenchRulers: [{ name: 'Napoleon III', reignOrTerm: '1852–1870', roleTitle: 'Emperor of the French' }],
    },
  },
  52: {
    pmId: 52,
    pmName: 'Archibald Primrose, 5th Earl of Rosebery',
    highlights: [
      { title: 'Harcourt\'s 1894 Death Duties Budget', description: 'Oversaw the introduction of graduated estate duty on inherited wealth, a major milestone in progressive taxation.', yearOrSpan: '1894' },
      { title: 'Uganda Protectorate', description: 'Formalised British imperial administration over Uganda in East Africa.', yearOrSpan: '1894' },
      { title: 'Cordite Vote & Liberal Division', description: 'Resigned after a surprise Commons defeat over Army cordite munitions stocks amid deep splits within the Liberal Cabinet.', yearOrSpan: '1895' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'Victoria', reignOrTerm: '1837–1901', roleTitle: 'Queen of the United Kingdom' }],
      usPresidents: [{ name: 'Grover Cleveland', reignOrTerm: '1893–1897', roleTitle: '24th US President' }],
      frenchRulers: [{ name: 'Félix Faure', reignOrTerm: '1895–1899', roleTitle: 'President of the French Republic' }],
    },
  },
  53: {
    pmId: 53,
    pmName: 'Arthur Balfour',
    highlights: [
      { title: 'Education Act of 1902', description: 'Created Local Education Authorities and dramatically expanded public secondary schooling across England and Wales.', yearOrSpan: '1902' },
      { title: 'Entente Cordiale (1904)', description: 'Ended centuries of Anglo-French colonial rivalry, paving the way for the First World War Allied alliance.', yearOrSpan: '1904' },
      { title: 'Committee of Imperial Defence & Irish Land Act', description: 'Modernised military strategic planning and enabled Irish tenant farmers to purchase their land via the Wyndham Act.', yearOrSpan: '1903–1904' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'Edward VII', reignOrTerm: '1901–1910', roleTitle: 'King of the United Kingdom' }],
      usPresidents: [{ name: 'Theodore Roosevelt', reignOrTerm: '1901–1909', roleTitle: '26th US President' }],
      frenchRulers: [{ name: 'Émile Loubet', reignOrTerm: '1899–1906', roleTitle: 'President of the French Republic' }],
    },
  },
  54: {
    pmId: 54,
    pmName: 'Henry Campbell-Bannerman',
    highlights: [
      { title: 'Official Title of Prime Minister', description: 'Given formal precedence in December 1905, becoming the first head of government officially designated "Prime Minister".', yearOrSpan: '1905' },
      { title: '1906 Liberal Landslide & Welfare Foundations', description: 'Won 397 seats and enacted free school meals, workmen\'s compensation, and the 1906 Trade Disputes Act protecting unions.', yearOrSpan: '1906–1907' },
      { title: 'Self-Government in South Africa & Anglo-Russian Entente', description: 'Granted responsible government to the Transvaal and Orange River Colony and completed the Triple Entente in 1907.', yearOrSpan: '1906–1907' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'Edward VII', reignOrTerm: '1901–1910', roleTitle: 'King of the United Kingdom' }],
      usPresidents: [{ name: 'Theodore Roosevelt', reignOrTerm: '1901–1909', roleTitle: '26th US President' }],
      frenchRulers: [{ name: 'Armand Fallières', reignOrTerm: '1906–1913', roleTitle: 'President of the French Republic' }],
    },
  },
  55: {
    pmId: 55,
    pmName: 'Bonar Law',
    highlights: [
      { title: 'End of the Coalition & 1922 Victory', description: 'Reasserted Conservative independence after the Carlton Club revolt and won a solid parliamentary majority promising "tranquillity".', yearOrSpan: '1922' },
      { title: 'Irish Free State Constitution Act', description: 'Completed the formal parliamentary ratification establishing the Irish Free State as a self-governing Dominion.', yearOrSpan: '1922' },
      { title: 'US War Debt Settlement', description: 'Authorized Chancellor Stanley Baldwin\'s renegotiation of Britain\'s World War I debts to the United States before resigning due to terminal illness.', yearOrSpan: '1923' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George V', reignOrTerm: '1910–1936', roleTitle: 'King of the United Kingdom' }],
      usPresidents: [{ name: 'Warren G. Harding', reignOrTerm: '1921–1923', roleTitle: '29th US President' }],
      frenchRulers: [{ name: 'Alexandre Millerand', reignOrTerm: '1920–1924', roleTitle: 'President of the French Republic' }],
    },
  },
  56: {
    pmId: 56,
    pmName: 'Stanley Baldwin',
    highlights: [
      { title: '1926 General Strike & Equal Franchise Act', description: 'Ended the nine-day General Strike peacefully and extended full voting rights to all women aged 21+ in 1928.', yearOrSpan: '1926–1928' },
      { title: 'Government of India Act (1935)', description: 'Passed the largest statute in British parliamentary history, expanding provincial self-government in India despite Churchill\'s opposition.', yearOrSpan: '1935' },
      { title: 'Abdication Crisis of King Edward VIII', description: 'Managed the constitutional crisis with quiet authority, securing a smooth accession for King George VI.', yearOrSpan: '1936' },
    ],
    contemporaries: {
      ukMonarchs: [
        { name: 'George V', reignOrTerm: '1910–1936', roleTitle: 'King of the United Kingdom' },
        { name: 'Edward VIII', reignOrTerm: '1936', roleTitle: 'King of the United Kingdom' },
        { name: 'George VI', reignOrTerm: '1936–1952', roleTitle: 'King of the United Kingdom' },
      ],
      usPresidents: [
        { name: 'Calvin Coolidge', reignOrTerm: '1923–1929', roleTitle: '30th US President' },
        { name: 'Franklin D. Roosevelt', reignOrTerm: '1933–1945', roleTitle: '32nd US President' },
      ],
      frenchRulers: [
        { name: 'Gaston Doumergue', reignOrTerm: '1924–1931', roleTitle: 'President of the French Republic' },
        { name: 'Albert Lebrun', reignOrTerm: '1932–1940', roleTitle: 'President of the French Republic' },
      ],
    },
  },
  57: {
    pmId: 57,
    pmName: 'Ramsay MacDonald',
    highlights: [
      { title: 'First Labour Government & Wheatley Housing Act', description: 'Proved Labour could govern constitutionally, launching a major council housing programme and diplomatic recognition of the USSR.', yearOrSpan: '1924' },
      { title: 'London Naval Treaty & Dawes Plan', description: 'Chaired major interwar diplomatic breakthroughs easing German reparations (1924) and limiting naval armaments (1930).', yearOrSpan: '1924–1930' },
      { title: 'Great Depression & National Government', description: 'Split from the Labour Party in 1931 to head a Conservative-backed National Government, leaving the Gold Standard to aid economic recovery.', yearOrSpan: '1931–1935' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'George V', reignOrTerm: '1910–1936', roleTitle: 'King of the United Kingdom' }],
      usPresidents: [
        { name: 'Calvin Coolidge', reignOrTerm: '1923–1929', roleTitle: '30th US President' },
        { name: 'Herbert Hoover', reignOrTerm: '1929–1933', roleTitle: '31st US President' },
        { name: 'Franklin D. Roosevelt', reignOrTerm: '1933–1945', roleTitle: '32nd US President' },
      ],
      frenchRulers: [
        { name: 'Gaston Doumergue', reignOrTerm: '1924–1931', roleTitle: 'President of the French Republic' },
        { name: 'Albert Lebrun', reignOrTerm: '1932–1940', roleTitle: 'President of the French Republic' },
      ],
    },
  },
  58: {
    pmId: 58,
    pmName: 'Anthony Eden',
    highlights: [
      { title: '1955 General Election Victory', description: 'Increased the Conservative majority shortly after succeeding Winston Churchill in April 1955.', yearOrSpan: '1955' },
      { title: 'Clean Air Act of 1956', description: 'Enacted pioneering environmental legislation introducing smoke-control zones following the Great Smog of London.', yearOrSpan: '1956' },
      { title: 'The Suez Crisis', description: 'Ordered an Anglo-French military intervention after Egypt nationalised the Suez Canal; US financial pressure forced a humiliating withdrawal and ended his career.', yearOrSpan: '1956–1957' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'Elizabeth II', reignOrTerm: '1952–2022', roleTitle: 'Queen of the United Kingdom' }],
      usPresidents: [{ name: 'Dwight D. Eisenhower', reignOrTerm: '1953–1961', roleTitle: '34th US President' }],
      frenchRulers: [{ name: 'René Coty', reignOrTerm: '1954–1959', roleTitle: 'President of the French Republic' }],
    },
  },
  59: {
    pmId: 59,
    pmName: 'Alec Douglas-Home',
    highlights: [
      { title: 'Disclaiming an Earldom for the Commons', description: 'Used the Peerage Act 1963 to renounce his title as 14th Earl of Home and win a by-election in Kinross and Western Perthshire.', yearOrSpan: '1963' },
      { title: 'Abolition of Resale Price Maintenance', description: 'Backed Edward Heath\'s 1964 Resale Prices Act, increasing retail competition and lowering consumer prices.', yearOrSpan: '1964' },
      { title: 'Narrow 1964 Election & Modernising Leadership Rules', description: 'Cut a massive Labour poll lead down to a 4-seat defeat, then introduced the first formal election rules for future Conservative leaders.', yearOrSpan: '1964–1965' },
    ],
    contemporaries: {
      ukMonarchs: [{ name: 'Elizabeth II', reignOrTerm: '1952–2022', roleTitle: 'Queen of the United Kingdom' }],
      usPresidents: [
        { name: 'John F. Kennedy', reignOrTerm: '1961–1963', roleTitle: '35th US President' },
        { name: 'Lyndon B. Johnson', reignOrTerm: '1963–1969', roleTitle: '36th US President' },
      ],
      frenchRulers: [{ name: 'Charles de Gaulle', reignOrTerm: '1959–1969', roleTitle: 'President of the French Republic' }],
    },
  },
};
