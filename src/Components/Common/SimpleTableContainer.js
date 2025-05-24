import React, { useState } from "react";
import { CardBody, Col, Row, Table } from "reactstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SimpleTableContainer = ({
  columns,
  data,
  isGlobalFilter,
  tableClass,
  theadClass,
  divClass,
  SearchPlaceholder,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  customFilters,
}) => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const pageSize = 10;

  // Simple search filter for local filtering
  const filteredData = searchTerm
    ? data?.filter((item) => {
        // Check if any column value includes the search term
        return columns.some((column) => {
          if (!column.accessorKey) return false;

          // Handle nested properties
          if (column.accessorKey.includes(".")) {
            const keys = column.accessorKey.split(".");
            let value = item;
            for (const key of keys) {
              value = value?.[key];
              if (value === undefined) break;
            }
            return value
              ?.toString()
              .toLowerCase()
              .includes(searchTerm.toLowerCase());
          }

          const value = item[column.accessorKey];
          return value
            ?.toString()
            .toLowerCase()
            .includes(searchTerm.toLowerCase());
        });
      })
    : data || [];

  return (
    <React.Fragment>
      {(isGlobalFilter || customFilters) && (
        <Row className="mb-3">
          <CardBody className="border border-dashed border-end-0 border-start-0">
            <form>
              <Row className="g-3">
                <Col sm={customFilters ? 6 : 12}>
                  <div className="">
                    <label htmlFor="search-bar-0">{t("Search")}</label>
                    <input
                      onChange={(e) => setSearchTerm(e.target.value)}
                      id="search-bar-0"
                      type="text"
                      className="form-control search"
                      placeholder={SearchPlaceholder}
                      value={searchTerm}
                    />
                  </div>
                </Col>
                {customFilters && <Col sm={6}>{customFilters}</Col>}
              </Row>
            </form>
          </CardBody>
        </Row>
      )}

      <div className={divClass}>
        <Table hover className={tableClass}>
          <thead className={theadClass}>
            <tr>
              {columns.map((column) => (
                <th key={column.header}>{column.header}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredData.map((item, index) => (
              <tr key={index}>
                {columns.map((column, colIndex) => (
                  <td key={colIndex}>
                    {column.cell
                      ? column.cell({
                          getValue: () =>
                            getNestedValue(item, column.accessorKey),
                          row: { original: item },
                        })
                      : getNestedValue(item, column.accessorKey)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      <Row className="align-items-center mt-2 g-3 text-center text-sm-start">
        <div className="col-sm">
          <div className="text-muted">
            {t("Showing")}{" "}
            <span className="fw-semibold ms-1">{filteredData.length}</span>{" "}
            {t("Results")}
          </div>
        </div>
        <div className="col-sm-auto">
          <ul className="pagination pagination-separated pagination-md justify-content-center justify-content-sm-start mb-0">
            <li
              className={currentPage === 1 ? "page-item disabled" : "page-item"}
            >
              <Link
                to="#"
                className="page-link"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1 && onPageChange) {
                    onPageChange(currentPage - 1);
                  }
                }}
              >
                {t("Previous")}
              </Link>
            </li>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <li
                key={page}
                className={`page-item ${currentPage === page ? "active" : ""}`}
              >
                <Link
                  to="#"
                  className="page-link"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onPageChange) {
                      onPageChange(page);
                    }
                  }}
                >
                  {page}
                </Link>
              </li>
            ))}
            <li
              className={
                currentPage === totalPages ? "page-item disabled" : "page-item"
              }
            >
              <Link
                to="#"
                className="page-link"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage < totalPages && onPageChange) {
                    onPageChange(currentPage + 1);
                  }
                }}
              >
                {t("Next")}
              </Link>
            </li>
          </ul>
        </div>
      </Row>
    </React.Fragment>
  );
};

// Helper function to get nested object values
const getNestedValue = (obj, path) => {
  if (!path) return "";
  if (!path.includes(".")) return obj[path];

  const keys = path.split(".");
  let value = obj;
  for (const key of keys) {
    value = value?.[key];
    if (value === undefined) return "";
  }
  return value;
};

export default SimpleTableContainer;
