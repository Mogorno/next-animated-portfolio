export default function getPagesList() {
    const titles = process.env.NEXT_PUBLIC_PAGE_TITLES;

    const pathnames = process.env.NEXT_PUBLIC_PAGE_PATHNAMES;

    if (!titles || !pathnames) return null;

    const titlesList = titles.split(',');
    const pathnamesList = pathnames.split(',');

    return titlesList.map((title, index) => {
        return {
            title: title,
            pathname: pathnamesList[index],
            index,
        };
    });
}
