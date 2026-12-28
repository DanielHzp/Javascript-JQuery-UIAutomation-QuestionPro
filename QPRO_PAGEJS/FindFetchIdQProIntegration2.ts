//This script is tailored to receive as many fetch lookups as needed incoming in the webhook body
//Ideally the same structure of column headers and rows must be kept in all workbooks where this script will be run
//Use typescript interface... synatx
interface WebhookPayload {
    fetchId: string;
    dataSourcePath?: string;
    [key: string]: string | undefined;
}

interface LookupRequest {
    key: string;
    columnName: string;
    number: number;
}

interface LookupResult {
    found: boolean;
    fetchId?: string;
    errorCode?: string;
    missingColumns?: string[];
    [key: string]: string | boolean | string[] | undefined;
}

function main(
    workbook: ExcelScript.Workbook,
    payloadJson: string
): string {

    let payload: WebhookPayload;

    try {
        payload = JSON.parse(payloadJson) as WebhookPayload;
    } catch {
        return JSON.stringify({
            found: false,
            errorCode: "INVALID_PAYLOAD_JSON"
        });
    }

    const fetchId = (payload.fetchId || "").trim();

    if (fetchId === "") {
        return JSON.stringify({
            found: false,
            errorCode: "FETCH_ID_EMPTY"
        });
    }

    // DH: Detect FetchLookup1, FetchLookup2 ... FetchLookupN.
    //User must make user they user exactly FetchLookup.. in the name of incoming variable
    //This will be handled in webhook body, as many FetchLookups found, as many iterationsmake here
    const lookups: LookupRequest[] = Object.keys(payload)
        .filter((key: string) => /^FetchLookup\d+$/.test(key))
        .map((key: string) => ({
            key: key,
            columnName: (payload[key] || "").trim(),
            number: Number(key.replace("FetchLookup", ""))
        }))
        .filter((lookup: LookupRequest) => lookup.columnName !== "")
        .sort(
            (first: LookupRequest, second: LookupRequest) =>
                first.number - second.number
        );

    if (lookups.length === 0) {
        return JSON.stringify({
            found: false,
            fetchId: fetchId,
            errorCode: "NO_FETCH_LOOKUPS"
        });
    }

    const worksheets = workbook.getWorksheets();

    if (worksheets.length === 0) {
        return JSON.stringify({
            found: false,
            errorCode: "NO_WORKSHEETS"
        });
    }

    const worksheet = worksheets[0];
    const usedRange = worksheet.getUsedRange(true);

    if (!usedRange) {
        return JSON.stringify({
            found: false,
            errorCode: "WORKSHEET_EMPTY"
        });
    }

    const rowCount = usedRange.getRowCount();
    const columnCount = usedRange.getColumnCount();
    const firstRowIndex = usedRange.getRowIndex();
    const firstColumnIndex = usedRange.getColumnIndex();

    if (rowCount < 2) {
        return JSON.stringify({
            found: false,
            errorCode: "NO_DATA_ROWS"
        });
    }

    // Read the header row once.
    const headers = worksheet
        .getRangeByIndexes(
            firstRowIndex,
            firstColumnIndex,
            1,
            columnCount
        )
        .getTexts()[0]
        .map((header: string) => header.trim());

    const missingColumns = lookups
        .filter(
            (lookup: LookupRequest) =>
                headers.indexOf(lookup.columnName) === -1
        )
        .map((lookup: LookupRequest) => lookup.columnName);

    if (missingColumns.length > 0) {
        return JSON.stringify({
            found: false,
            fetchId: fetchId,
            errorCode: "REQUESTED_COLUMNS_NOT_FOUND",
            missingColumns: missingColumns
        });
    }
//DH Here is we could evaluate if optimization with native excel functions called with typescript syntax methods for excel Range.find()
//Option A
    // Read the FetchId column once.
    const fetchIdValues = worksheet
        .getRangeByIndexes(
            firstRowIndex + 1,
            firstColumnIndex,
            rowCount - 1,
            1
        )
        .getTexts();

    const normalizedFetchId = fetchId.toLowerCase();
    let relativeRowIndex = -1;

    for (let rowIndex = 0; rowIndex < fetchIdValues.length; rowIndex++) {
        const currentFetchId =
            (fetchIdValues[rowIndex][0] || "").trim().toLowerCase();

        if (currentFetchId === normalizedFetchId) {
            relativeRowIndex = rowIndex;
            break;
        }
    }

    if (relativeRowIndex === -1) {
        return JSON.stringify({
            found: false,
            fetchId: fetchId,
            errorCode: "FETCH_ID_NOT_FOUND"
        });
    }

    const absoluteRowIndex =
        firstRowIndex + relativeRowIndex + 1;


//Extraction option B
/*
    // Read the FetchId column once.
    // DH: Use native Excel Range.find() instead of reading all FetchIds.
    const fetchIdRange = worksheet.getRangeByIndexes(
        firstRowIndex + 1,
        firstColumnIndex,
        rowCount - 1,
        1
    );

    const matchedCell = fetchIdRange.find(fetchId.trim(), {
        completeMatch: true,
        matchCase: false,
        searchDirection: ExcelScript.SearchDirection.forward
    });

    if (!matchedCell) {
        return JSON.stringify({
            found: false,
            fetchId: fetchId,
            errorCode: "FETCH_ID_NOT_FOUND"
        });
    }

    const absoluteRowIndex = matchedCell.getRowIndex();
*/
    // Read the matching row once, regardless of lookup count.
    const matchedRow = worksheet
        .getRangeByIndexes(
            absoluteRowIndex,
            firstColumnIndex,
            1,
            columnCount
        )
        .getTexts()[0];

    const response: LookupResult = {
        found: true,
        fetchId: fetchId
    };

    lookups.forEach((lookup: LookupRequest) => {
        const columnIndex = headers.indexOf(lookup.columnName);

        // Response keys stay predictable for QuestionPro mapping.
        //MUST BE FLAT JSON FOR QUETIONPRO CORRET CUSTOM VARIABLE MAPPING
        response[lookup.key] = matchedRow[columnIndex] || "";
    });

    return JSON.stringify(response);
  
}