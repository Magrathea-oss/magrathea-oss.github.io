/* Auto-generated AWS-grade API Reference Catalog — 208 individual operations (111 official S3 + SearchObjects + 27 S3Tables + 16 Iceberg REST v1 + 11 Drive + 12 WebDAV + 30 STS/Admin) */
window.MAGRATHEA_API_CATALOG = [
  {
    "name": "ListBuckets",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-buckets",
    "groupTitle": "11.1 S3 — Service & Bucket Lifecycle",
    "method": "GET",
    "uri": "/?max-buckets={MaxBuckets}&continuation-token={ContinuationToken}&prefix={Prefix}",
    "status": "implemented-and-validated",
    "iam": "s3:ListAllMyBuckets",
    "summary": "Returns the list of general-purpose buckets owned by or accessible to the authenticated sender.",
    "description": "Enumerates buckets in canonical lexicographical order from the durable bucket registry (or Ratis cluster state machine in HA3 mode). Supports optional pagination via max-buckets and continuation-token as well as prefix filtering, returning standard S3 ListAllMyBucketsResult XML (or JSON when Accept: application/json is requested).",
    "authNotes": "Requires s3:ListAllMyBuckets on arn:aws:s3:::*. Anonymous requests are rejected with 403 AccessDenied.",
    "requestSyntax": "GET /?max-buckets=100&prefix=prod- HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "max-buckets",
        "Query",
        "integer (1..10000)",
        "Optional",
        "Maximum number of buckets returned in a single page; emits ContinuationToken when truncated."
      ],
      [
        "continuation-token",
        "Query",
        "string",
        "Optional",
        "Opaque pagination cursor returned by a previous truncated ListBuckets response."
      ],
      [
        "prefix",
        "Query",
        "string",
        "Optional",
        "Limits returned buckets to names starting with the specified prefix."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListAllMyBucketsResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Owner>\n    <ID>magrathea-owner</ID>\n    <DisplayName>magrathea</DisplayName>\n  </Owner>\n  <Buckets>\n    <Bucket>\n      <Name>prod-analytics</Name>\n      <CreationDate>2026-12-30T10:15:00Z</CreationDate>\n      <BucketRegion>us-east-1</BucketRegion>\n    </Bucket>\n  </Buckets>\n</ListAllMyBucketsResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "ListAllMyBucketsResult",
        "XML Root",
        "Container",
        "Root container for owner identity and bucket list."
      ],
      [
        "Owner.ID / Owner.DisplayName",
        "XML Body",
        "string",
        "Canonical user ID and display name of the bucket owner."
      ],
      [
        "Buckets.Bucket.Name",
        "XML Body",
        "string",
        "Bucket name (3..63 lowercase DNS-compliant characters)."
      ],
      [
        "Buckets.Bucket.CreationDate",
        "XML Body",
        "ISO-8601 timestamp",
        "UTC timestamp when the bucket was committed."
      ],
      [
        "ContinuationToken",
        "XML Body",
        "string",
        "Present when results are truncated by max-buckets."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "InvalidArgument",
        "400 Bad Request",
        "max-buckets is non-positive or continuation-token is malformed."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api list-buckets --max-buckets 50",
    "httpExample": "GET / HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 ...\n\nHTTP/1.1 200 OK\nContent-Type: application/xml\n\n<ListAllMyBucketsResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">...</ListAllMyBucketsResult>"
  },
  {
    "name": "ListDirectoryBuckets",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-buckets",
    "groupTitle": "11.1 S3 — Service & Bucket Lifecycle",
    "method": "GET",
    "uri": "/?directory-buckets&continuation-token={ContinuationToken}&max-directory-buckets={MaxBuckets}",
    "status": "implemented-and-validated",
    "iam": "s3:ListAllMyBuckets",
    "summary": "Lists S3 Express One Zone directory buckets (--x-s3 suffix) registered on the node or cluster.",
    "description": "Dispatched when ?directory-buckets is present or when the Host header targets an s3express-* endpoint. Filters the durable bucket registry to directory buckets configured with DataRedundancy=SingleAvailabilityZone / Location Type=AvailabilityZone.",
    "authNotes": "Requires s3:ListAllMyBuckets (or s3express:ListAllMyDirectoryBuckets).",
    "requestSyntax": "GET /?directory-buckets&max-directory-buckets=100 HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "directory-buckets",
        "Query",
        "flag",
        "Yes",
        "Selects the S3 Express directory-bucket listing subresource."
      ],
      [
        "max-directory-buckets",
        "Query",
        "integer (1..1000)",
        "Optional",
        "Maximum number of directory buckets to return per page."
      ],
      [
        "continuation-token",
        "Query",
        "string",
        "Optional",
        "Pagination token from a previous ListDirectoryBuckets call."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListAllMyDirectoryBucketsResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Buckets>\n    <Bucket>\n      <Name>hot-scratch--use1-az1--x-s3</Name>\n      <CreationDate>2026-12-30T10:20:00Z</CreationDate>\n    </Bucket>\n  </Buckets>\n</ListAllMyDirectoryBucketsResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "ListAllMyDirectoryBucketsResult.Buckets",
        "XML Body",
        "List<Bucket>",
        "Directory buckets matching the account."
      ],
      [
        "ContinuationToken",
        "XML Body",
        "string",
        "Next pagination cursor if truncated."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api list-directory-buckets",
    "httpExample": "GET /?directory-buckets HTTP/1.1\nHost: s3express-use1-az1.127.0.0.1:8080\n\nHTTP/1.1 200 OK\n<ListAllMyDirectoryBucketsResult>...</ListAllMyDirectoryBucketsResult>"
  },
  {
    "name": "CreateBucket",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-buckets",
    "groupTitle": "11.1 S3 — Service & Bucket Lifecycle",
    "method": "PUT",
    "uri": "/{Bucket}",
    "status": "implemented-and-validated",
    "iam": "s3:CreateBucket",
    "summary": "Creates a new bucket in the unified namespace with optional Object Lock (WORM), Canned ACL, Object Ownership, and LocationConstraint.",
    "description": "Atomically registers a DNS-compliant bucket name (3..63 chars) in the durable BucketStore (or Ratis consensus log in Fixed-HA3 / dynamic cluster mode). Every created bucket is immediately visible 1:1 across S3, WebDAV, SMB, Native Apple Time Machine, and Magrathea Drive. Passing x-amz-bucket-object-lock-enabled: true permanently enables WORM Object Lock and automatically activates Object Versioning.",
    "authNotes": "Requires s3:CreateBucket on arn:aws:s3:::{Bucket}. Setting a public x-amz-acl fails closed if account/default PublicAccessBlock forbids public ACLs.",
    "requestSyntax": "PUT /{Bucket} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-acl: private|public-read|public-read-write|authenticated-read\nx-amz-bucket-object-lock-enabled: true|false\nx-amz-object-ownership: BucketOwnerEnforced|BucketOwnerPreferred|ObjectWriter\nContent-Type: application/xml\nContent-Length: 199\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<CreateBucketConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <LocationConstraint>eu-central-1</LocationConstraint>\n</CreateBucketConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string (3..63 lowercase DNS label)",
        "Yes",
        "Globally unique bucket name within the Magrathea namespace (no uppercase, underscores, or IP-address formatting)."
      ],
      [
        "x-amz-acl",
        "Header",
        "canned-acl enum",
        "Optional",
        "Initial Canned ACL (defaults to private when ObjectOwnership allows ACLs)."
      ],
      [
        "x-amz-bucket-object-lock-enabled",
        "Header",
        "boolean",
        "Optional",
        "When true, enables regulatory WORM Object Lock and forces Versioning=Enabled."
      ],
      [
        "x-amz-object-ownership",
        "Header",
        "BucketOwnerEnforced | BucketOwnerPreferred | ObjectWriter",
        "Optional",
        "Initial ObjectOwnership rule; BucketOwnerEnforced disables ACLs in favor of IAM policies."
      ],
      [
        "x-amz-grant-full-control / read / write / read-acp / write-acp",
        "Header",
        "grantee-spec",
        "Optional",
        "Explicit ACL grants at creation time (rejected if BucketOwnerEnforced)."
      ]
    ],
    "requestBody": [
      [
        "CreateBucketConfiguration",
        "Container (Optional)",
        "No",
        "Optional XML body; omit when using the default us-east-1 region."
      ],
      [
        "LocationConstraint",
        "string",
        "No",
        "Logical region constraint persisted in bucket metadata and returned by GetBucketLocation."
      ],
      [
        "Bucket.DataRedundancy / Location.Type",
        "string",
        "No",
        "Optional S3 Express directory-bucket parameters (SingleAvailabilityZone / AvailabilityZone)."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nLocation: /{Bucket}",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Location",
        "Header",
        "URI path",
        "Canonical path of the newly created bucket (/{Bucket})."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "InvalidBucketName",
        "400 Bad Request",
        "Bucket name violates S3 DNS naming rules (length outside 3..63, uppercase characters, adjacent dots, or IP format)."
      ],
      [
        "BucketAlreadyOwnedByYou",
        "409 Conflict",
        "Bucket already exists and is owned by the requesting principal (in non-us-east-1 or strict mode)."
      ],
      [
        "BucketAlreadyExists",
        "409 Conflict",
        "Bucket already exists and is owned by a different principal."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "CreateBucketConfiguration XML payload is syntactically invalid."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api create-bucket \\\n  --bucket compliance-vault \\\n  --object-lock-enabled-for-bucket \\\n  --create-bucket-configuration LocationConstraint=eu-central-1",
    "httpExample": "PUT /compliance-vault HTTP/1.1\nHost: 127.0.0.1:8080\nx-amz-bucket-object-lock-enabled: true\n\nHTTP/1.1 200 OK\nLocation: /compliance-vault"
  },
  {
    "name": "HeadBucket",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-buckets",
    "groupTitle": "11.1 S3 — Service & Bucket Lifecycle",
    "method": "HEAD",
    "uri": "/{Bucket}",
    "status": "implemented-and-validated",
    "iam": "s3:ListBucket",
    "summary": "Determines whether a bucket exists and whether the caller has permission to access it.",
    "description": "Performs an O(1) metadata lookup against the bucket registry without scanning object references, returning x-amz-bucket-region on success.",
    "authNotes": "Requires s3:ListBucket on arn:aws:s3:::{Bucket}. Enforces x-amz-expected-bucket-owner when supplied.",
    "requestSyntax": "HEAD /{Bucket} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-expected-bucket-owner: magrathea-owner",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name to probe."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nx-amz-bucket-region: us-east-1",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "x-amz-bucket-region",
        "Header",
        "string",
        "Configured AWS region of the bucket (e.g. us-east-1, eu-central-1)."
      ]
    ],
    "errors": [
      [
        "404 Not Found",
        "404 Not Found",
        "Bucket does not exist (HEAD responses omit an XML body per HTTP RFC 9110)."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Bucket exists but caller lacks s3:ListBucket or x-amz-expected-bucket-owner mismatched."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api head-bucket --bucket compliance-vault",
    "httpExample": "HEAD /compliance-vault HTTP/1.1\nHost: 127.0.0.1:8080\n\nHTTP/1.1 200 OK\nx-amz-bucket-region: eu-central-1"
  },
  {
    "name": "DeleteBucket",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-buckets",
    "groupTitle": "11.1 S3 — Service & Bucket Lifecycle",
    "method": "DELETE",
    "uri": "/{Bucket}",
    "status": "implemented-and-validated",
    "iam": "s3:DeleteBucket",
    "summary": "Deletes an empty bucket and its associated bucket-level metadata configurations.",
    "description": "Verifies in O(1) via the OrderedDiskReferenceIndex and S3ObjectVersionStore that zero live objects, historical versions, or delete markers remain in the bucket before removing its BucketConfig entry and quota ledger.",
    "authNotes": "Requires s3:DeleteBucket on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-expected-bucket-owner: magrathea-owner",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Name of the empty bucket to remove."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "BucketNotEmpty",
        "409 Conflict",
        "Bucket still contains at least one live object, historical noncurrent version, or delete marker."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api delete-bucket --bucket scratch-temp",
    "httpExample": "DELETE /scratch-temp HTTP/1.1\nHost: 127.0.0.1:8080\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetBucketLocation",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-buckets",
    "groupTitle": "11.1 S3 — Service & Bucket Lifecycle",
    "method": "GET",
    "uri": "/{Bucket}?location",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketLocation",
    "summary": "Returns the Region (LocationConstraint) configured when the bucket was created.",
    "description": "Reads the persisted LocationConstraint from BucketConfig. Per AWS S3 wire compatibility, buckets in us-east-1 return an empty <LocationConstraint/> element while non-default regions return their region string.",
    "authNotes": "Requires s3:GetBucketLocation on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?location HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "location",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the bucket location subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<LocationConstraint xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">eu-central-1</LocationConstraint>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "LocationConstraint",
        "XML Root",
        "string | empty",
        "Bucket region identifier (empty element for us-east-1)."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Specified bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-bucket-location --bucket compliance-vault",
    "httpExample": "GET /compliance-vault?location HTTP/1.1\nHost: 127.0.0.1:8080\n\nHTTP/1.1 200 OK\n<LocationConstraint xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">eu-central-1</LocationConstraint>"
  },
  {
    "name": "CreateSession",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-buckets",
    "groupTitle": "11.1 S3 — Service & Bucket Lifecycle",
    "method": "GET / POST",
    "uri": "/{Bucket}?session",
    "status": "implemented-and-validated",
    "iam": "s3:CreateSession (s3express:CreateSession)",
    "summary": "Issues short-lived S3 Express session credentials scoped to a specific bucket for low-latency data-plane requests.",
    "description": "Generates time-bounded session credentials (AccessKeyId, SecretAccessKey, SessionToken, Expiration) bound to either ReadOnly or ReadWrite mode as requested by x-amz-create-session-mode.",
    "authNotes": "Requires s3:CreateSession on arn:aws:s3:::{Bucket}. Resulting token is passed via x-amz-s3session-token or X-Amz-Security-Token.",
    "requestSyntax": "GET /{Bucket}?session HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-create-session-mode: ReadOnly|ReadWrite",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target directory or general-purpose bucket."
      ],
      [
        "session",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the S3 Express session creation endpoint."
      ],
      [
        "x-amz-create-session-mode",
        "Header",
        "ReadOnly | ReadWrite",
        "Optional",
        "Privilege scope of the issued session credentials (defaults to ReadWrite)."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<CreateSessionResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Credentials>\n    <AccessKeyId>ASIAS3EXPRESS0001</AccessKeyId>\n    <SecretAccessKey>...</SecretAccessKey>\n    <SessionToken>...</SessionToken>\n    <Expiration>2026-12-30T13:00:00Z</Expiration>\n  </Credentials>\n</CreateSessionResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Credentials.AccessKeyId",
        "XML Body",
        "string",
        "Ephemeral ASIA... key ID."
      ],
      [
        "Credentials.SecretAccessKey",
        "XML Body",
        "string",
        "Ephemeral HMAC signing secret."
      ],
      [
        "Credentials.SessionToken",
        "XML Body",
        "string",
        "Opaque session token required on subsequent bucket requests."
      ],
      [
        "Credentials.Expiration",
        "XML Body",
        "ISO-8601 UTC",
        "Session expiry timestamp."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "InvalidArgument",
        "400 Bad Request",
        "x-amz-create-session-mode is neither ReadOnly nor ReadWrite."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api create-session \\\n  --bucket hot-scratch--use1-az1--x-s3 --session-mode ReadWrite",
    "httpExample": "GET /hot-scratch--use1-az1--x-s3?session HTTP/1.1\nx-amz-create-session-mode: ReadOnly\n\nHTTP/1.1 200 OK\n<CreateSessionResult>...</CreateSessionResult>"
  },
  {
    "name": "PutObject",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "PUT",
    "uri": "/{Bucket}/{Key+}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject (+ s3:PutObjectTagging, s3:PutObjectAcl, s3:PutObjectRetention, s3:PutObjectLegalHold when respective headers are set)",
    "summary": "Streams an object through the selected YAML Storage Policy pipeline and commits an atomic immutable manifest.",
    "description": "Ingests an unsplit reactive Flux<DataBuffer> stream (zero upfront chunking when DEDUP and ERASURE_CODING are disabled), verifies single-pass SigV4 and all 5 flexible checksums (CRC32, CRC32C, CRC64NVME, SHA-1, SHA-256 + Content-MD5) fail-closed before commit, executes the bucket or x-amz-storage-class saving pipeline (DEDUP -> COMPRESS -> CRYPT/PQC -> Reed-Solomon EC), enforces per-key If-Match / If-None-Match preconditions and bucket byte quotas, assigns a durable versionId when Versioning is Enabled, and notifies WebDAV, SMB, Time Machine, Drive /sync/v1, Bucket Notifications, WAN Replication, and S3 Metadata Tables.",
    "authNotes": "Requires s3:PutObject on arn:aws:s3:::{Bucket}/{Key}. Additional headers x-amz-tagging, x-amz-acl, x-amz-object-lock-retain-until-date, or x-amz-object-lock-legal-hold require their corresponding IAM sub-permissions.",
    "requestSyntax": "PUT /{Bucket}/{Key+} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/octet-stream\nContent-Length: 1048576\nx-amz-storage-class: STANDARD|PLAIN|ZSTD_ARCHIVE|ENCRYPTED_STANDARD|PARANOID_MODE|GLACIER\nx-amz-checksum-sha256: <base64-sha256>\nIf-None-Match: *\nx-amz-server-side-encryption: AES256|aws:kms\nx-amz-tagging: env=prod&team=core\nx-amz-meta-custom-key: custom-value\nx-amz-object-lock-mode: GOVERNANCE|COMPLIANCE\nx-amz-object-lock-retain-until-date: 2030-01-01T00:00:00Z\nx-amz-object-lock-legal-hold: ON|OFF\n\n<raw binary object stream>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Destination bucket name."
      ],
      [
        "Key+",
        "URI Path",
        "UTF-8 string (1..1024 bytes)",
        "Yes",
        "Destination object key (must not target /.magrathea-internal/)."
      ],
      [
        "Content-Type",
        "Header",
        "MIME type",
        "Optional",
        "Stored media type returned on GetObject/HeadObject (defaults to application/octet-stream)."
      ],
      [
        "Content-MD5",
        "Header",
        "base64 MD5 (24 chars)",
        "Optional",
        "RFC 1864 MD5 integrity check; mismatch fails closed with 400 BadDigest."
      ],
      [
        "x-amz-checksum-crc32 / crc32c / crc64nvme / sha1 / sha256",
        "Header or Trailer",
        "base64 digest",
        "Optional",
        "Incremental streaming wire verification across all 5 AWS flexible checksum algorithms."
      ],
      [
        "x-amz-storage-class",
        "Header",
        "StorageClassId",
        "Optional",
        "Selects a standalone storage-policies/*.yaml pipeline (e.g. STANDARD, PLAIN, ZSTD_ARCHIVE, PARANOID_MODE)."
      ],
      [
        "If-None-Match",
        "Header",
        "*",
        "Optional",
        "Atomic create-only precondition; fails with 412 PreconditionFailed if a current live object already exists."
      ],
      [
        "If-Match",
        "Header",
        "quoted ETag",
        "Optional",
        "Atomic compare-and-swap overwrite; fails with 412 PreconditionFailed if current ETag differs."
      ],
      [
        "x-amz-server-side-encryption",
        "Header",
        "AES256 | aws:kms",
        "Optional",
        "Activates 64 KiB streaming SSE-S3 or Vault Transit SSE-KMS envelope encryption."
      ],
      [
        "x-amz-server-side-encryption-customer-algorithm / key / key-MD5",
        "Header",
        "AES256 + base64 32B key + base64 MD5",
        "Optional",
        "Activates caller-managed SSE-C without storing the raw key on disk."
      ],
      [
        "x-amz-acl",
        "Header",
        "canned-acl",
        "Optional",
        "Object Canned ACL (rejected with 400 AccessControlListNotSupported when BucketOwnerEnforced)."
      ],
      [
        "x-amz-tagging",
        "Header",
        "URL-encoded k=v&...",
        "Optional",
        "Up to 10 initial tags applied atomically with publication."
      ],
      [
        "x-amz-meta-*",
        "Header",
        "UTF-8 string",
        "Optional",
        "User-defined metadata preserved verbatim across restarts and visible as WebDAV properties / SMB xattrs."
      ],
      [
        "x-amz-object-lock-mode / retain-until-date / legal-hold",
        "Header",
        "WORM settings",
        "Optional",
        "Initial WORM retention and/or regulatory Legal Hold (requires Object-Lock-enabled bucket)."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "<Binary Stream>",
        "raw bytes | aws-chunked stream",
        "Yes (0..5 GiB single PUT)",
        "Object payload streamed directly to AsynchronousFileChannel / pipeline stages without heap buffering."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nETag: \"9e107d9d372bb6826bd81d3542a419d6\"\nx-amz-version-id: 01941f2a-8c3b-7000-9a12-4f88c0a1b2c3\nx-amz-checksum-sha256: 47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=\nx-amz-server-side-encryption: AES256",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "ETag",
        "Header",
        "quoted hex string",
        "MD5 digest (or SSE-salted / multipart digest) uniquely identifying the committed payload representation."
      ],
      [
        "x-amz-version-id",
        "Header",
        "string",
        "Immutable version ID when bucket Versioning is Enabled (or 'null' when Suspended)."
      ],
      [
        "x-amz-checksum-*",
        "Header",
        "base64 digest",
        "Echoed verified flexible checksum value."
      ],
      [
        "x-amz-server-side-encryption",
        "Header",
        "AES256 | aws:kms",
        "Present when server-side encryption was applied at rest."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "BadDigest",
        "400 Bad Request",
        "Streamed payload bytes did not match Content-MD5 or x-amz-checksum-* (uncommitted artifacts rolled back)."
      ],
      [
        "InvalidDigest",
        "400 Bad Request",
        "Declared checksum or Content-MD5 is not valid base64 or has the wrong byte length."
      ],
      [
        "PreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag or If-None-Match: * condition did not hold under the per-key commit lease."
      ],
      [
        "EntityTooLarge",
        "400 Bad Request",
        "Payload exceeds configured single-PUT ceiling or remaining bucket byte quota."
      ],
      [
        "InvalidStorageClass",
        "400 Bad Request",
        "x-amz-storage-class does not match any loaded storage-policies/*.yaml class."
      ],
      [
        "AccessControlListNotSupported",
        "400 Bad Request",
        "Non-default x-amz-acl supplied on a bucket with ObjectOwnership=BucketOwnerEnforced."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-object \\\n  --bucket compliance-vault \\\n  --key reports/2026-annual.pdf \\\n  --body ./2026-annual.pdf \\\n  --storage-class PARANOID_MODE \\\n  --checksum-algorithm SHA256 \\\n  --if-none-match \"*\"",
    "httpExample": "PUT /compliance-vault/reports/2026-annual.pdf HTTP/1.1\nHost: 127.0.0.1:8080\nx-amz-storage-class: PARANOID_MODE\nIf-None-Match: *\nContent-Length: 4096\n\n<binary bytes>\n\nHTTP/1.1 200 OK\nETag: \"7c4a8d09ca3762af61e59520943dc264\"\nx-amz-version-id: v-000001"
  },
  {
    "name": "GetObject",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "GET",
    "uri": "/{Bucket}/{Key+}?versionId={VersionId}&partNumber={PartNumber}&response-content-type={Type}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject (or s3:GetObjectVersion when versionId is specified)",
    "summary": "Streams an object (or a stripe/window-targeted HTTP 206 byte range) in exact inverse pipeline order.",
    "description": "Resolves the latest reference (or historical versionId) in O(1), verifies manifest byte integrity via the checksum-keyed snapshot cache, executes the exact inverse transform plan recorded in the immutable manifest (Reed-Solomon healthy-read zero-parity fast-path or k-of-(k+m) reconstruction -> AEAD/ML-KEM decrypt -> streaming decompress -> window concat), and streams response-native Netty buffers directly to the socket. Supports targeted Range: bytes=start-end reads without decoding non-intersecting EC stripes or PQC windows.",
    "authNotes": "Requires s3:GetObject (or s3:GetObjectVersion) or public-read ACL / Bucket Policy when not blocked by PublicAccessBlock.",
    "requestSyntax": "GET /{Bucket}/{Key+}?versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nRange: bytes=0-65535\nIf-Match: \"9e107d9d372bb6826bd81d3542a419d6\"\nx-amz-checksum-mode: ENABLED",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Bucket name containing the object."
      ],
      [
        "Key+",
        "URI Path",
        "string",
        "Yes",
        "Object key to retrieve."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Retrieves a specific immutable historical version instead of the current head."
      ],
      [
        "partNumber",
        "Query",
        "integer (1..10000)",
        "Optional",
        "Retrieves the exact byte range of a single committed multipart part."
      ],
      [
        "Range",
        "Header",
        "bytes=start-end | bytes=start- | bytes=-suffix",
        "Optional",
        "Requests partial content (HTTP 206); reads only intersecting EC stripes / PQC frames."
      ],
      [
        "If-Match / If-None-Match / If-Modified-Since / If-Unmodified-Since",
        "Header",
        "ETag / HTTP-date",
        "Optional",
        "RFC 9110 conditional headers (returns 304 Not Modified or 412 PreconditionFailed)."
      ],
      [
        "x-amz-checksum-mode",
        "Header",
        "ENABLED",
        "Optional",
        "Emits stored x-amz-checksum-* headers on the response."
      ],
      [
        "x-amz-server-side-encryption-customer-*",
        "Header",
        "SSE-C headers",
        "Conditional",
        "Required when the object was encrypted with customer-provided SSE-C keys."
      ],
      [
        "response-content-type / disposition / encoding / language / cache-control / expires",
        "Query",
        "string",
        "Optional",
        "Overrides the corresponding response HTTP header (requires authenticated request)."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK (or 206 Partial Content)\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nETag: \"9e107d9d372bb6826bd81d3542a419d6\"\nContent-Length: 1048576\nAccept-Ranges: bytes\nLast-Modified: Wed, 30 Dec 2026 11:45:00 GMT\nx-amz-version-id: 01941f2a-8c3b-7000-9a12-4f88c0a1b2c3\nx-amz-storage-class: PARANOID_MODE\nx-amz-tagging-count: 2\nContent-Type: application/octet-stream\n\n<streamed object bytes>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "ETag",
        "Header",
        "quoted string",
        "Committed entity tag."
      ],
      [
        "Content-Length / Content-Range",
        "Header",
        "integer / bytes start-end/total",
        "Exact byte length of returned payload (and slice bounds for 206 Partial Content)."
      ],
      [
        "x-amz-version-id",
        "Header",
        "string",
        "Version ID of the returned object."
      ],
      [
        "x-amz-delete-marker",
        "Header",
        "true",
        "Returned on 404/405 when the current head or requested versionId is a Delete Marker."
      ],
      [
        "x-amz-storage-class",
        "Header",
        "string",
        "Storage Class under which the version was persisted."
      ],
      [
        "x-amz-restore",
        "Header",
        "ongoing-request=\"false\", expiry-date=\"...\"",
        "Present on restored GLACIER / DEEP_ARCHIVE objects."
      ],
      [
        "x-amz-object-lock-mode / retain-until-date / legal-hold",
        "Header",
        "WORM metadata",
        "Returned when WORM retention or Legal Hold is active on the version."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchKey",
        "404 Not Found",
        "Object key does not exist or its current head is a Delete Marker."
      ],
      [
        "NoSuchVersion",
        "404 Not Found",
        "Explicitly requested versionId does not exist."
      ],
      [
        "MethodNotAllowed",
        "405 Method Not Allowed",
        "Explicitly requested versionId refers to a Delete Marker."
      ],
      [
        "InvalidObjectState",
        "403 Forbidden",
        "Object has been transitioned to GLACIER / DEEP_ARCHIVE cold storage and has not yet been rehydrated via RestoreObject."
      ],
      [
        "InvalidRange",
        "416 Range Not Satisfiable",
        "Requested byte range starts beyond the end of the object."
      ],
      [
        "PreconditionFailed",
        "412 Precondition Failed",
        "If-Match or If-Unmodified-Since precondition failed."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-object \\\n  --bucket compliance-vault \\\n  --key reports/2026-annual.pdf \\\n  --range \"bytes=0-65535\" ./slice.bin",
    "httpExample": "GET /compliance-vault/reports/2026-annual.pdf HTTP/1.1\nRange: bytes=0-1023\n\nHTTP/1.1 206 Partial Content\nContent-Range: bytes 0-1023/4096\nContent-Length: 1024\n\n<1024 bytes>"
  },
  {
    "name": "HeadObject",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "HEAD",
    "uri": "/{Bucket}/{Key+}?versionId={VersionId}&partNumber={PartNumber}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject (or s3:GetObjectVersion)",
    "summary": "Retrieves all committed object metadata, checksums, WORM state, and user headers without opening data shards.",
    "description": "Serves object metadata directly from the manifest parse cache and object-config store in O(1) without reading payload files or reconstructing EC shards.",
    "authNotes": "Requires s3:GetObject (or s3:GetObjectVersion when versionId is supplied).",
    "requestSyntax": "HEAD /{Bucket}/{Key+}?versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-checksum-mode: ENABLED",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Bucket name."
      ],
      [
        "Key+",
        "URI Path",
        "string",
        "Yes",
        "Object key."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Specific object version ID."
      ],
      [
        "partNumber",
        "Query",
        "integer (1..10000)",
        "Optional",
        "Inspects size and headers of part N."
      ],
      [
        "x-amz-checksum-mode",
        "Header",
        "ENABLED",
        "Optional",
        "Includes stored x-amz-checksum-* headers."
      ],
      [
        "If-Match / If-None-Match / If-Modified-Since / If-Unmodified-Since",
        "Header",
        "condition",
        "Optional",
        "Conditional metadata check."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nETag: \"9e107d9d372bb6826bd81d3542a419d6\"\nContent-Length: 1048576\nContent-Type: application/pdf\nx-amz-version-id: 01941f2a-8c3b-7000-9a12-4f88c0a1b2c3\nx-amz-storage-class: PARANOID_MODE\nx-amz-object-lock-legal-hold: ON",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "ETag / Content-Length / Content-Type / Last-Modified",
        "Header",
        "standard metadata",
        "Identical to GetObject headers without response body bytes."
      ],
      [
        "x-amz-meta-*",
        "Header",
        "string",
        "User-defined metadata and cooperative WebDAV/SMB lease headers (x-amz-meta-magrathea-lock-*)."
      ],
      [
        "x-amz-mp-parts-count",
        "Header",
        "integer",
        "Number of parts when the object was assembled via CompleteMultipartUpload."
      ]
    ],
    "errors": [
      [
        "404 Not Found",
        "404 Not Found",
        "Bucket, key, or versionId does not exist (x-amz-delete-marker: true if current head is a Delete Marker)."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Caller lacks s3:GetObject."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Conditional header did not match."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api head-object \\\n  --bucket compliance-vault --key reports/2026-annual.pdf",
    "httpExample": "HEAD /compliance-vault/reports/2026-annual.pdf HTTP/1.1\n\nHTTP/1.1 200 OK\nContent-Length: 4096\nx-amz-storage-class: PARANOID_MODE"
  },
  {
    "name": "DeleteObject",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "DELETE",
    "uri": "/{Bucket}/{Key+}?versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:DeleteObject (or s3:DeleteObjectVersion + optional s3:BypassGovernanceRetention)",
    "summary": "Inserts a Delete Marker on versioned buckets (when versionId is omitted) or permanently deletes an unlocked version.",
    "description": "On unversioned buckets, unlinks the latest reference and schedules fenced background artifact reclamation on the maintenance calendar. On versioned buckets without versionId, commits a non-destructive Delete Marker (even if historical versions are WORM-locked). When an explicit versionId is supplied, checks regulatory WORM LegalHold and Retention fail-closed before permanently removing that version.",
    "authNotes": "Permanent deletion (?versionId=) requires s3:DeleteObjectVersion. Active LegalHold=ON or unexpired COMPLIANCE retention cannot be bypassed by any user; GOVERNANCE retention requires x-amz-bypass-governance-retention: true AND s3:BypassGovernanceRetention.",
    "requestSyntax": "DELETE /{Bucket}/{Key+}?versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-bypass-governance-retention: true|false\nIf-Match: \"9e107d9d372bb6826bd81d3542a419d6\"",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket."
      ],
      [
        "Key+",
        "URI Path",
        "string",
        "Yes",
        "Target object key."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Permanently deletes the specified version or Delete Marker instead of inserting a new Delete Marker."
      ],
      [
        "x-amz-bypass-governance-retention",
        "Header",
        "boolean",
        "Optional",
        "Bypasses unexpired GOVERNANCE retention when caller holds s3:BypassGovernanceRetention."
      ],
      [
        "If-Match",
        "Header",
        "ETag",
        "Optional",
        "Conditional delete guard matching the current object ETag."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nx-amz-delete-marker: true\nx-amz-version-id: dm-01941f30-1122",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "x-amz-delete-marker",
        "Header",
        "boolean",
        "true if a Delete Marker was created or deleted."
      ],
      [
        "x-amz-version-id",
        "Header",
        "string",
        "Version ID of the newly created Delete Marker or permanently deleted version."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "AccessDenied (WORM Locked)",
        "403 Forbidden",
        "Target version has active LegalHold=ON, unexpired COMPLIANCE retention, or unbypassed GOVERNANCE retention."
      ],
      [
        "PreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag did not match."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api delete-object \\\n  --bucket team-files --key drafts/old.txt",
    "httpExample": "DELETE /team-files/drafts/old.txt HTTP/1.1\n\nHTTP/1.1 204 No Content\nx-amz-delete-marker: true\nx-amz-version-id: dm-0001"
  },
  {
    "name": "DeleteObjects",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "POST",
    "uri": "/{Bucket}?delete",
    "status": "implemented-and-validated",
    "iam": "s3:DeleteObject (+ s3:DeleteObjectVersion for versioned entries)",
    "summary": "Deletes up to 1,000 objects or specific object versions in a single atomic-per-item XML batch request.",
    "description": "Evaluates each <Object><Key/><VersionId/></Object> independently: WORM-protected or missing-version entries return per-key <Error> elements (even when <Quiet>true</Quiet>) without aborting valid sibling deletions in the same batch.",
    "authNotes": "Requires s3:DeleteObject per key and s3:DeleteObjectVersion when VersionId is specified.",
    "requestSyntax": "POST /{Bucket}?delete HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-MD5: <base64-md5>\nx-amz-bypass-governance-retention: true|false\nContent-Type: application/xml\nContent-Length: 273\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<Delete xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Quiet>false</Quiet>\n  <Object>\n    <Key>logs/2026-01.log</Key>\n  </Object>\n  <Object>\n    <Key>logs/2026-02.log</Key>\n    <VersionId>v-00042</VersionId>\n  </Object>\n</Delete>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "delete",
        "Query",
        "subresource flag",
        "Yes",
        "Selects multi-object batch deletion."
      ],
      [
        "Content-MD5 / x-amz-checksum-*",
        "Header",
        "base64 digest",
        "Recommended",
        "Integrity checksum of the XML batch body."
      ],
      [
        "x-amz-bypass-governance-retention",
        "Header",
        "boolean",
        "Optional",
        "Applies governance bypass to versioned items in the batch."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "Delete",
        "XML Root",
        "Yes",
        "Root container (1..1000 Object elements)."
      ],
      [
        "Quiet",
        "boolean",
        "No",
        "When true, omits <Deleted> entries and returns only <Error> entries."
      ],
      [
        "Object.Key",
        "string",
        "Yes",
        "Object key to delete."
      ],
      [
        "Object.VersionId",
        "string",
        "No",
        "Specific version ID to permanently remove."
      ],
      [
        "Object.ETag",
        "string",
        "No",
        "Optional per-item ETag precondition."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<DeleteResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Deleted>\n    <Key>logs/2026-01.log</Key>\n    <DeleteMarker>true</DeleteMarker>\n    <DeleteMarkerVersionId>dm-0019</DeleteMarkerVersionId>\n  </Deleted>\n  <Error>\n    <Key>logs/2026-02.log</Key>\n    <VersionId>v-00042</VersionId>\n    <Code>AccessDenied</Code>\n    <Message>Object is protected by WORM Legal Hold</Message>\n  </Error>\n</DeleteResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Deleted",
        "XML List",
        "Container",
        "Per-item deletion confirmation (omitted when Quiet=true)."
      ],
      [
        "Error",
        "XML List",
        "Container",
        "Per-item failure (AccessDenied on WORM hold, NoSuchVersion, PreconditionFailed)."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Empty Object list, >1000 objects, or invalid XML structure."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api delete-objects \\\n  --bucket team-files \\\n  --delete 'Objects=[{Key=tmp/a.txt},{Key=tmp/b.txt}],Quiet=false'",
    "httpExample": "POST /team-files?delete HTTP/1.1\n\n<Delete><Object><Key>tmp/a.txt</Key></Object></Delete>\n\nHTTP/1.1 200 OK\n<DeleteResult><Deleted><Key>tmp/a.txt</Key></Deleted></DeleteResult>"
  },
  {
    "name": "CopyObject",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "PUT",
    "uri": "/{Bucket}/{Key+}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject (source) + s3:PutObject (destination)",
    "summary": "Creates a server-side copy of an existing object (or specific versionId) with conditional source guards and metadata/tag directives.",
    "description": "Executes entirely inside the server without transferring payload bytes over the client network. Supports URL-encoded x-amz-copy-source with optional ?versionId=, four conditional source headers (x-amz-copy-source-if-match, if-none-match, if-modified-since, if-unmodified-since), COPY vs REPLACE directives for user metadata and object tags, and storage-class / encryption transcoding.",
    "authNotes": "Requires s3:GetObject (or s3:GetObjectVersion) on the source object and s3:PutObject on the destination bucket/key.",
    "requestSyntax": "PUT /{Bucket}/{Key+} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-copy-source: /source-bucket/source-key.parquet?versionId=v-0001\nx-amz-copy-source-if-match: \"9e107d9d372bb6826bd81d3542a419d6\"\nx-amz-metadata-directive: COPY|REPLACE\nx-amz-tagging-directive: COPY|REPLACE\nx-amz-storage-class: ZSTD_ARCHIVE",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Destination bucket and object key."
      ],
      [
        "x-amz-copy-source",
        "Header",
        "/{SrcBucket}/{SrcKey}[?versionId={Vid}]",
        "Yes",
        "URL-encoded source bucket, key, and optional versionId."
      ],
      [
        "x-amz-copy-source-if-match / if-none-match / if-modified-since / if-unmodified-since",
        "Header",
        "ETag / HTTP-date",
        "Optional",
        "Source preconditions; failure aborts before destination mutation with 412 PreconditionFailed."
      ],
      [
        "x-amz-metadata-directive",
        "Header",
        "COPY | REPLACE",
        "Optional",
        "COPY (default) inherits source user metadata; REPLACE installs x-amz-meta-* headers from this request."
      ],
      [
        "x-amz-tagging-directive",
        "Header",
        "COPY | REPLACE",
        "Optional",
        "COPY (default) copies source tags; REPLACE installs x-amz-tagging from this request."
      ],
      [
        "x-amz-storage-class",
        "Header",
        "StorageClassId",
        "Optional",
        "Target Storage Policy for the copied destination object."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nx-amz-version-id: v-dest-0002\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<CopyObjectResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <LastModified>2026-12-30T12:00:00Z</LastModified>\n  <ETag>\"9e107d9d372bb6826bd81d3542a419d6\"</ETag>\n</CopyObjectResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "CopyObjectResult.ETag",
        "XML Body",
        "quoted string",
        "ETag of the newly written destination object."
      ],
      [
        "CopyObjectResult.LastModified",
        "XML Body",
        "ISO-8601 UTC",
        "Commit timestamp of the destination object."
      ],
      [
        "x-amz-copy-source-version-id",
        "Header",
        "string",
        "Source versionId read during the copy."
      ],
      [
        "x-amz-version-id",
        "Header",
        "string",
        "Destination versionId assigned on commit."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket / NoSuchKey / NoSuchVersion",
        "404 Not Found",
        "Source or destination bucket, source key, or source versionId does not exist."
      ],
      [
        "PreconditionFailed",
        "412 Precondition Failed",
        "Source x-amz-copy-source-if-* or destination If-Match/If-None-Match condition failed."
      ],
      [
        "InvalidObjectState",
        "403 Forbidden",
        "Source object is an unrestored cold-tier GLACIER stub."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api copy-object \\\n  --copy-source \"team-files/reports/q4.csv\" \\\n  --bucket archive-vault --key 2026/q4.csv --storage-class ZSTD_ARCHIVE",
    "httpExample": "PUT /archive-vault/2026/q4.csv HTTP/1.1\nx-amz-copy-source: /team-files/reports/q4.csv\n\nHTTP/1.1 200 OK\n<CopyObjectResult><ETag>\"...\"</ETag></CopyObjectResult>"
  },
  {
    "name": "RenameObject",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "PUT",
    "uri": "/{Bucket}/{Key+}?rename",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject + s3:GetObject + s3:DeleteObject",
    "summary": "Atomically renames an object within the same bucket in O(1) metadata time without rewriting physical data shards.",
    "description": "Rebinds the committed manifest reference from x-amz-rename-source to the destination key inside the same bucket without touching or copying bulk payload files, EC shards, or PQC ciphertext.",
    "authNotes": "Requires s3:GetObject and s3:DeleteObject on the source key plus s3:PutObject on the destination key.",
    "requestSyntax": "PUT /{Bucket}/{DestinationKey+}?rename HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-rename-source: /{Bucket}/{SourceKey}\nIf-None-Match: *",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / DestinationKey+",
        "URI Path",
        "string",
        "Yes",
        "Bucket and new target key."
      ],
      [
        "rename",
        "Query",
        "subresource flag",
        "Yes",
        "Selects atomic in-bucket object rename."
      ],
      [
        "x-amz-rename-source",
        "Header",
        "string",
        "Yes",
        "URL-encoded source key within the same bucket."
      ],
      [
        "If-Match / If-None-Match",
        "Header",
        "condition",
        "Optional",
        "Destination overwrite guard."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchKey",
        "404 Not Found",
        "x-amz-rename-source does not exist."
      ],
      [
        "PreconditionFailed",
        "412 Precondition Failed",
        "Destination precondition failed."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files/final/spec.pdf?rename\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"x-amz-rename-source: /team-files/drafts/spec.pdf\"",
    "httpExample": "PUT /team-files/final/spec.pdf?rename HTTP/1.1\nx-amz-rename-source: /team-files/drafts/spec.pdf\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetObjectAttributes",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "GET",
    "uri": "/{Bucket}/{Key+}?attributes&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObjectAttributes (or s3:GetObject)",
    "summary": "Returns selected rich metadata (ETag, Checksum, ObjectParts, StorageClass, ObjectSize) in structured XML.",
    "description": "Projects only the attribute groups listed in x-amz-object-attributes from the committed manifest, including paginated multipart part boundaries and all 5 flexible checksums.",
    "authNotes": "Requires s3:GetObjectAttributes (and s3:GetObjectVersionAttributes when versionId is specified).",
    "requestSyntax": "GET /{Bucket}/{Key+}?attributes HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-object-attributes: ETag,Checksum,ObjectParts,StorageClass,ObjectSize\nx-amz-max-parts: 1000\nx-amz-part-number-marker: 0",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and key."
      ],
      [
        "attributes",
        "Query",
        "subresource flag",
        "Yes",
        "Selects GetObjectAttributes."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Specific version ID."
      ],
      [
        "x-amz-object-attributes",
        "Header",
        "comma-separated enum",
        "Yes",
        "One or more of: ETag, Checksum, ObjectParts, StorageClass, ObjectSize."
      ],
      [
        "x-amz-max-parts / x-amz-part-number-marker",
        "Header",
        "integer",
        "Optional",
        "Paginates ObjectParts for multipart objects."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nLast-Modified: Wed, 30 Dec 2026 11:45:00 GMT\nx-amz-version-id: v-0001\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<GetObjectAttributesResponse xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <ETag>9e107d9d372bb6826bd81d3542a419d6</ETag>\n  <Checksum>\n    <ChecksumSHA256>47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=</ChecksumSHA256>\n  </Checksum>\n  <StorageClass>PARANOID_MODE</StorageClass>\n  <ObjectSize>1048576</ObjectSize>\n</GetObjectAttributesResponse>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "ETag",
        "XML Body",
        "unquoted hex string",
        "Entity tag without surrounding quotes per AWS GetObjectAttributes schema."
      ],
      [
        "Checksum",
        "XML Body",
        "Container",
        "ChecksumCRC32, ChecksumCRC32C, ChecksumCRC64NVME, ChecksumSHA1, or ChecksumSHA256."
      ],
      [
        "ObjectParts",
        "XML Body",
        "Container",
        "TotalPartsCount and Part entries when assembled via Multipart Upload."
      ],
      [
        "StorageClass / ObjectSize",
        "XML Body",
        "string / long",
        "Committed storage class and logical decoded byte size."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket / NoSuchKey / NoSuchVersion",
        "404 Not Found",
        "Target resource does not exist."
      ],
      [
        "InvalidArgument",
        "400 Bad Request",
        "x-amz-object-attributes is missing or names an unknown attribute."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-object-attributes \\\n  --bucket compliance-vault --key reports/2026-annual.pdf \\\n  --object-attributes ETag Checksum StorageClass ObjectSize",
    "httpExample": "GET /compliance-vault/reports/2026-annual.pdf?attributes HTTP/1.1\nx-amz-object-attributes: ETag,ObjectSize\n\nHTTP/1.1 200 OK\n<GetObjectAttributesResponse><ETag>...</ETag><ObjectSize>4096</ObjectSize></GetObjectAttributesResponse>"
  },
  {
    "name": "RestoreObject",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "POST",
    "uri": "/{Bucket}/{Key+}?restore&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:RestoreObject",
    "summary": "Rehydrates an archived GLACIER / DEEP_ARCHIVE cold-tier stub back into readable NVMe storage for a bounded number of days.",
    "description": "Verifies the Ed25519 + ML-DSA-65 Post-Quantum integrity seal on the local 0-byte cold stub, fetches and SHA-256-verifies the offloaded payload from the configured cold tier (IlmRemoteColdTierEngine), restores readable status for <Days>, and populates x-amz-restore: ongoing-request=\"false\", expiry-date=\"...\".",
    "authNotes": "Requires s3:RestoreObject on arn:aws:s3:::{Bucket}/{Key}.",
    "requestSyntax": "POST /{Bucket}/{Key+}?restore HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 215\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<RestoreRequest xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Days>7</Days>\n  <GlacierJobParameters>\n    <Tier>Standard</Tier>\n  </GlacierJobParameters>\n</RestoreRequest>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Archived bucket and key."
      ],
      [
        "restore",
        "Query",
        "subresource flag",
        "Yes",
        "Selects cold-tier restoration."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Specific archived version ID."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "RestoreRequest.Days",
        "integer (>= 1)",
        "Yes",
        "Number of days the restored temporary copy remains readable before re-cooling."
      ],
      [
        "GlacierJobParameters.Tier",
        "Expedited | Standard | Bulk",
        "No",
        "Retrieval priority tier."
      ]
    ],
    "responseSyntax": "HTTP/1.1 202 Accepted (or 200 OK if already restored)\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "InvalidObjectState",
        "403 Forbidden",
        "Object is not in GLACIER or DEEP_ARCHIVE storage class."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Days is missing or non-positive."
      ],
      [
        "NoSuchKey",
        "404 Not Found",
        "Target object does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api restore-object \\\n  --bucket cold-archive --key 2022/ledger.tar.zst \\\n  --restore-request '{\"Days\":7,\"GlacierJobParameters\":{\"Tier\":\"Standard\"}}'",
    "httpExample": "POST /cold-archive/2022/ledger.tar.zst?restore HTTP/1.1\n\n<RestoreRequest><Days>7</Days></RestoreRequest>\n\nHTTP/1.1 202 Accepted"
  },
  {
    "name": "SelectObjectContent",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "POST",
    "uri": "/{Bucket}/{Key+}?select&select-type=2",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject",
    "summary": "Executes streaming SQL projections and predicates over CSV or JSON Lines objects (including GZIP/ZSTD) using binary AWS EventStream framing.",
    "description": "Evaluates SELECT projections, WHERE predicates, and LIMIT clauses in bounded O(1) memory without buffering the whole object on heap, emitting authentic CRC32-framed binary application/vnd.amazon.eventstream messages (Records, Stats, End).",
    "authNotes": "Requires s3:GetObject on arn:aws:s3:::{Bucket}/{Key}.",
    "requestSyntax": "POST /{Bucket}/{Key+}?select&select-type=2 HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 589\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<SelectObjectContentRequest xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Expression>SELECT s.region, s.amount FROM S3Object s WHERE CAST(s.amount AS FLOAT) &gt; 100.0 LIMIT 50</Expression>\n  <ExpressionType>SQL</ExpressionType>\n  <InputSerialization>\n    <CompressionType>NONE|GZIP</CompressionType>\n    <CSV><FileHeaderInfo>USE</FileHeaderInfo><FieldDelimiter>,</FieldDelimiter></CSV>\n  </InputSerialization>\n  <OutputSerialization>\n    <JSON><RecordDelimiter>\\n</RecordDelimiter></JSON>\n  </OutputSerialization>\n</SelectObjectContentRequest>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target CSV or JSON object."
      ],
      [
        "select & select-type=2",
        "Query",
        "string",
        "Yes",
        "Selects AWS S3 Select v2 binary EventStream protocol."
      ]
    ],
    "requestBody": [
      [
        "Expression",
        "SQL string",
        "Yes",
        "Bounded SQL SELECT query over S3Object."
      ],
      [
        "ExpressionType",
        "SQL",
        "Yes",
        "Must be SQL."
      ],
      [
        "InputSerialization",
        "CSV | JSON + CompressionType",
        "Yes",
        "Declares input format (CSV with USE/IGNORE/NONE header info, or JSON DOCUMENT/LINES) and NONE/GZIP compression."
      ],
      [
        "OutputSerialization",
        "CSV | JSON",
        "Yes",
        "Declares record formatting inside emitted Records frames."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/vnd.amazon.eventstream\n\n<Binary CRC32-framed AWS EventStream: :event-type=Records -> :event-type=Stats -> :event-type=End>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Records frame",
        "EventStream",
        "binary payload",
        "Filtered UTF-8 CSV/JSON records."
      ],
      [
        "Stats frame",
        "EventStream",
        "XML payload",
        "<Stats><BytesScanned/><BytesProcessed/><BytesReturned/></Stats>."
      ],
      [
        "End frame",
        "EventStream",
        "terminal marker",
        "Signals clean stream completion without truncation."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "InvalidTextEncoding / ParseError / MissingHeaders",
        "400 Bad Request",
        "SQL syntax or CSV/JSON serialization mismatch."
      ],
      [
        "NoSuchKey",
        "404 Not Found",
        "Target object does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api select-object-content \\\n  --bucket analytics --key sales-2026.csv \\\n  --expression \"SELECT * FROM s3object s WHERE s.region = 'EU'\" \\\n  --expression-type SQL \\\n  --input-serialization '{\"CSV\":{\"FileHeaderInfo\":\"USE\"}}' \\\n  --output-serialization '{\"JSON\":{}}' ./filtered.json",
    "httpExample": "POST /analytics/sales-2026.csv?select&select-type=2 HTTP/1.1\n\n<SelectObjectContentRequest>...</SelectObjectContentRequest>\n\nHTTP/1.1 200 OK\nContent-Type: application/vnd.amazon.eventstream"
  },
  {
    "name": "GetObjectTorrent",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "GET",
    "uri": "/{Bucket}/{Key+}?torrent",
    "status": "implemented-and-validated",
    "iam": "s3:GetObjectTorrent (or s3:GetObject)",
    "summary": "Generates a valid Bencoded BitTorrent v1 metainfo (.torrent) descriptor with SHA-1 piece hashes for an object.",
    "description": "Streams the committed object to compute authentic 256 KiB SHA-1 piece digests and returns an application/x-bittorrent bencoded dictionary.",
    "authNotes": "Requires s3:GetObjectTorrent or s3:GetObject.",
    "requestSyntax": "GET /{Bucket}/{Key+}?torrent HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and object key."
      ],
      [
        "torrent",
        "Query",
        "subresource flag",
        "Yes",
        "Requests BitTorrent metainfo generation."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Disposition: attachment; filename=\"object.torrent\"\nContent-Type: application/x-bittorrent\n\nd8:announce...4:infod6:lengthi1048576e4:name...12:piece lengthi262144e6:pieces20:...ee",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Bencoded Torrent Dictionary",
        "Binary Body",
        "application/x-bittorrent",
        "Standard BitTorrent v1 info dictionary containing name, length, piece length, and concatenated 20-byte SHA-1 piece digests."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchKey",
        "404 Not Found",
        "Target object does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-object-torrent \\\n  --bucket releases --key iso/linux.iso ./linux.iso.torrent",
    "httpExample": "GET /releases/iso/linux.iso?torrent HTTP/1.1\n\nHTTP/1.1 200 OK\nContent-Type: application/x-bittorrent"
  },
  {
    "name": "WriteGetObjectResponse",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "POST",
    "uri": "/WriteGetObjectResponse",
    "status": "implemented-and-validated",
    "iam": "s3-object-lambda:WriteGetObjectResponse",
    "summary": "Accepts transformed GetObject payloads and response metadata from S3 Object Lambda style compute workers.",
    "description": "Validates x-amz-request-route and x-amz-request-token headers and streams transformed bytes back to the awaiting caller exchange.",
    "authNotes": "Requires valid x-amz-request-route, x-amz-request-token, and SigV4 authentication.",
    "requestSyntax": "POST /WriteGetObjectResponse HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-request-route: route-01\nx-amz-request-token: tok-99182\nx-amz-fwd-status: 200\nx-amz-fwd-header-Content-Type: application/json\n\n<transformed payload stream>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "x-amz-request-route",
        "Header",
        "string",
        "Yes",
        "Routing target identifier supplied to the worker."
      ],
      [
        "x-amz-request-token",
        "Header",
        "string",
        "Yes",
        "Single-use correlation token authorizing the response stream."
      ],
      [
        "x-amz-fwd-status / x-amz-fwd-header-*",
        "Header",
        "HTTP status / headers",
        "Optional",
        "Status code and headers forwarded to the downstream GetObject client."
      ]
    ],
    "requestBody": [
      [
        "<Stream>",
        "bytes",
        "Optional",
        "Transformed response body."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "InvalidRequest",
        "400 Bad Request",
        "Missing x-amz-request-route or x-amz-request-token."
      ]
    ],
    "cliExample": "curl -X POST http://127.0.0.1:8080/WriteGetObjectResponse \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"x-amz-request-route: r1\" -H \"x-amz-request-token: t1\" --data-binary '{\"redacted\":true}'",
    "httpExample": "POST /WriteGetObjectResponse HTTP/1.1\nx-amz-request-route: r1\nx-amz-request-token: t1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "UpdateObjectEncryption",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "PUT",
    "uri": "/{Bucket}/{Key+}?encryption&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject + s3:PutEncryptionConfiguration",
    "summary": "Rotates or upgrades an existing object's DEK envelope (including zero-copy classical-to-Post-Quantum ML-KEM-1024 header re-wrapping).",
    "description": "Re-wraps the object's Data Encryption Key header (e.g. upgrading AES-256 KEK wrapping to Hybrid ML-KEM-1024) in O(1) without decrypting or rewriting GiBs of bulk frame ciphertext on disk (ADR 0143).",
    "authNotes": "Requires s3:PutObject and encryption authority on the target object.",
    "requestSyntax": "PUT /{Bucket}/{Key+}?encryption HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-server-side-encryption: AES256|aws:kms|ML_KEM_1024\nx-amz-server-side-encryption-aws-kms-key-id: pqc-sovereign-mlkem1024-key",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and object key."
      ],
      [
        "encryption",
        "Query",
        "subresource flag",
        "Yes",
        "Selects in-place object envelope encryption rotation."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Specific version ID to re-wrap."
      ],
      [
        "x-amz-server-side-encryption",
        "Header",
        "string",
        "Yes",
        "Target server-side encryption envelope mode."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nx-amz-server-side-encryption: ML_KEM_1024",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "x-amz-server-side-encryption",
        "Header",
        "string",
        "Updated encryption envelope mode."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchKey",
        "404 Not Found",
        "Target object does not exist."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/compliance-vault/archive.bin?encryption\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"x-amz-server-side-encryption: ML_KEM_1024\"",
    "httpExample": "PUT /compliance-vault/archive.bin?encryption HTTP/1.1\nx-amz-server-side-encryption: ML_KEM_1024\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "ListObjectsV2",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "GET",
    "uri": "/{Bucket}?list-type=2&prefix={Prefix}&delimiter={Delimiter}&max-keys={MaxKeys}&continuation-token={Token}&start-after={StartAfter}&fetch-owner={Bool}&encoding-type=url",
    "status": "implemented-and-validated",
    "iam": "s3:ListBucket",
    "summary": "Lists current live objects in unsigned UTF-8 key order using O(max-keys) LSM/SSTable cursor seeks.",
    "description": "Seeks directly into OrderedDiskReferenceIndex (O(1) heap RAM even above 1,000,000 keys), folds hierarchical prefixes via delimiter into <CommonPrefixes>, and issues bucket-bound HMAC-SHA256 NextContinuationToken cursors that reject cross-bucket token replay fail-closed.",
    "authNotes": "Requires s3:ListBucket on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?list-type=2&prefix=2026/&delimiter=/&max-keys=1000&fetch-owner=true HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Bucket to list."
      ],
      [
        "list-type",
        "Query",
        "2",
        "Yes",
        "Selects ListObjectsV2."
      ],
      [
        "prefix",
        "Query",
        "string",
        "Optional",
        "Limits results to keys beginning with prefix."
      ],
      [
        "delimiter",
        "Query",
        "string (typically '/')",
        "Optional",
        "Groups keys containing delimiter after prefix into CommonPrefixes."
      ],
      [
        "max-keys",
        "Query",
        "integer (0..1000, default 1000)",
        "Optional",
        "Maximum keys + common prefixes returned in this page."
      ],
      [
        "continuation-token",
        "Query",
        "HMAC-signed cursor",
        "Optional",
        "Resumes listing from NextContinuationToken of a previous page."
      ],
      [
        "start-after",
        "Query",
        "string",
        "Optional",
        "Starts listing strictly after the given key on the initial page."
      ],
      [
        "fetch-owner",
        "Query",
        "boolean",
        "Optional",
        "Includes <Owner> element inside each <Contents> entry."
      ],
      [
        "encoding-type",
        "Query",
        "url",
        "Optional",
        "URL-encodes key names containing control characters."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListBucketResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Name>team-files</Name>\n  <Prefix>2026/</Prefix>\n  <Delimiter>/</Delimiter>\n  <KeyCount>1</KeyCount>\n  <MaxKeys>1000</MaxKeys>\n  <IsTruncated>false</IsTruncated>\n  <Contents>\n    <Key>2026/budget.csv</Key>\n    <LastModified>2026-12-30T11:00:00Z</LastModified>\n    <ETag>\"9e107d9d372bb6826bd81d3542a419d6\"</ETag>\n    <Size>18432</Size>\n    <StorageClass>STANDARD</StorageClass>\n  </Contents>\n  <CommonPrefixes>\n    <Prefix>2026/invoices/</Prefix>\n  </CommonPrefixes>\n</ListBucketResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "IsTruncated / NextContinuationToken",
        "XML Body",
        "boolean / string",
        "Pagination indicator and HMAC-authenticated cursor for the next page."
      ],
      [
        "Contents",
        "XML List",
        "Object summary",
        "Key, LastModified, ETag, ChecksumAlgorithm, Size, StorageClass, and optional Owner."
      ],
      [
        "CommonPrefixes",
        "XML List",
        "Prefix summary",
        "Rolled-up virtual folder prefixes matching delimiter."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ],
      [
        "InvalidArgument",
        "400 Bad Request",
        "continuation-token signature is invalid or belongs to a different bucket, or max-keys < 0."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api list-objects-v2 \\\n  --bucket team-files --prefix \"2026/\" --delimiter \"/\" --max-keys 100",
    "httpExample": "GET /team-files?list-type=2&prefix=2026/&delimiter=/ HTTP/1.1\n\nHTTP/1.1 200 OK\n<ListBucketResult>...</ListBucketResult>"
  },
  {
    "name": "ListObjects",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "GET",
    "uri": "/{Bucket}?prefix={Prefix}&delimiter={Delimiter}&marker={Marker}&max-keys={MaxKeys}&encoding-type=url",
    "status": "implemented-and-validated",
    "iam": "s3:ListBucket",
    "summary": "Legacy S3 ListObjects v1 marker-paginated bucket listing.",
    "description": "Walks OrderedDiskReferenceIndex starting strictly after marker in O(max-keys) bounded pages for legacy S3 v1 SDKs and tools.",
    "authNotes": "Requires s3:ListBucket on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?prefix=backups/&marker=backups/2026-01.tar&max-keys=500 HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Bucket name."
      ],
      [
        "prefix / delimiter / max-keys / encoding-type",
        "Query",
        "string / int",
        "Optional",
        "Prefix filter, folder delimiter, and page limit."
      ],
      [
        "marker",
        "Query",
        "string",
        "Optional",
        "Lexicographical key cursor after which listing resumes."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListBucketResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Name>team-files</Name>\n  <Marker>backups/2026-01.tar</Marker>\n  <MaxKeys>500</MaxKeys>\n  <IsTruncated>false</IsTruncated>\n  <Contents>\n    <Key>backups/2026-02.tar</Key>\n    <LastModified>2026-12-30T11:00:00Z</LastModified>\n    <ETag>\"4d186321c1a7f0f354b297e8914ab240\"</ETag>\n    <Size>10485760</Size>\n    <StorageClass>STANDARD</StorageClass>\n  </Contents>\n</ListBucketResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "NextMarker",
        "XML Body",
        "string",
        "Returned when IsTruncated=true and delimiter is specified."
      ],
      [
        "Contents / CommonPrefixes",
        "XML Body",
        "Lists",
        "Matching objects and rolled-up prefixes."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api list-objects --bucket team-files --max-keys 100",
    "httpExample": "GET /team-files?max-keys=100 HTTP/1.1\n\nHTTP/1.1 200 OK\n<ListBucketResult>...</ListBucketResult>"
  },
  {
    "name": "ListObjectVersions",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "GET",
    "uri": "/{Bucket}?versions&prefix={Prefix}&delimiter={Delimiter}&key-marker={KeyMarker}&version-id-marker={VidMarker}&max-keys={MaxKeys}",
    "status": "implemented-and-validated",
    "iam": "s3:ListBucketVersions",
    "summary": "Lists every live version, historical noncurrent version, and Delete Marker in a bucket.",
    "description": "Paginates through S3ObjectVersionStore in O(max-keys) pages ordered by UTF-8 key and newest-first version chronology, enabling Time-Travel recovery of overwritten or deleted files.",
    "authNotes": "Requires s3:ListBucketVersions on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?versions&prefix=docs/&max-keys=500 HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "versions",
        "Query",
        "subresource flag",
        "Yes",
        "Selects multi-version and delete-marker listing."
      ],
      [
        "prefix / delimiter / max-keys",
        "Query",
        "string / int",
        "Optional",
        "Key prefix filter, delimiter, and page size."
      ],
      [
        "key-marker / version-id-marker",
        "Query",
        "string",
        "Optional",
        "Compound pagination cursor from NextKeyMarker and NextVersionIdMarker."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListVersionsResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Name>team-files</Name>\n  <IsTruncated>false</IsTruncated>\n  <Version>\n    <Key>docs/contract.pdf</Key>\n    <VersionId>v-0002</VersionId>\n    <IsLatest>true</IsLatest>\n    <LastModified>2026-12-30T11:30:00Z</LastModified>\n    <ETag>\"9e107d9d372bb6826bd81d3542a419d6\"</ETag>\n    <Size>84210</Size>\n    <StorageClass>STANDARD</StorageClass>\n  </Version>\n  <DeleteMarker>\n    <Key>docs/obsolete.pdf</Key>\n    <VersionId>dm-0003</VersionId>\n    <IsLatest>true</IsLatest>\n    <LastModified>2026-12-30T11:40:00Z</LastModified>\n  </DeleteMarker>\n</ListVersionsResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Version",
        "XML List",
        "Container",
        "Live and historical object versions with VersionId and IsLatest."
      ],
      [
        "DeleteMarker",
        "XML List",
        "Container",
        "Delete marker tombstones with VersionId and IsLatest."
      ],
      [
        "NextKeyMarker / NextVersionIdMarker",
        "XML Body",
        "string",
        "Compound cursor when IsTruncated=true."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api list-object-versions \\\n  --bucket team-files --prefix docs/",
    "httpExample": "GET /team-files?versions HTTP/1.1\n\nHTTP/1.1 200 OK\n<ListVersionsResult>...</ListVersionsResult>"
  },
  {
    "name": "SearchObjects",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-objects",
    "groupTitle": "11.2 S3 — Object CRUD, Listings, Select & Restore",
    "method": "GET",
    "uri": "/{Bucket}?search={QueryExpression}&max-keys={MaxKeys}",
    "status": "implemented-and-validated",
    "iam": "s3:ListBucket",
    "summary": "Magrathea sub-20 ms secondary-index query filtering objects by tag, user metadata, content-type, byte size, and timestamp.",
    "description": "Queries SecondaryObjectMetadataIndex directly on disk without full bucket scans, supporting predicates on tag:<k>=<v>, meta:<k>=<v>, contentType=<mime>, minSize=<bytes>, maxSize=<bytes>, and modifiedAfter=<iso>.",
    "authNotes": "Requires s3:ListBucket on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?search=tag:department=finance&max-keys=100 HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Bucket to search."
      ],
      [
        "search",
        "Query",
        "predicate expression",
        "Yes",
        "Secondary-index filter expression (e.g. tag:department=finance, contentType=text/csv)."
      ],
      [
        "max-keys",
        "Query",
        "integer (1..1000)",
        "Optional",
        "Maximum matching entries returned."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListBucketResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Name>team-files</Name>\n  <KeyCount>1</KeyCount>\n  <Contents>\n    <Key>2026/q4-ledger.csv</Key>\n    <Size>65536</Size>\n    <StorageClass>PARANOID_MODE</StorageClass>\n  </Contents>\n</ListBucketResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Contents",
        "XML List",
        "Object summary",
        "Objects matching the secondary-index predicate."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "curl -s \"http://127.0.0.1:8080/team-files?search=tag:department=finance\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /team-files?search=tag:department=finance HTTP/1.1\n\nHTTP/1.1 200 OK\n<ListBucketResult>...</ListBucketResult>"
  },
  {
    "name": "CreateMultipartUpload",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-multipart",
    "groupTitle": "11.3 S3 — Multipart Uploads (Up to 5 TiB)",
    "method": "POST",
    "uri": "/{Bucket}/{Key+}?uploads",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject",
    "summary": "Initiates a durable multipart upload session and returns an UploadId.",
    "description": "Persists a durable MultipartUploadState session (replicated via Ratis in HA3 cluster mode) capturing target Storage Class, SSE-S3/SSE-C/SSE-KMS settings, flexible checksum algorithm, user metadata, tags, and WORM Object Lock attributes.",
    "authNotes": "Requires s3:PutObject on arn:aws:s3:::{Bucket}/{Key} (or bucket ARN for ListMultipartUploads).",
    "requestSyntax": "POST /{Bucket}/{Key+}?uploads HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/octet-stream\nx-amz-storage-class: STANDARD|PLAIN|ZSTD_ARCHIVE|PARANOID_MODE\nx-amz-checksum-algorithm: CRC32|CRC32C|CRC64NVME|SHA1|SHA256\nx-amz-server-side-encryption: AES256|aws:kms\nx-amz-tagging: project=lakehouse",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket (and object key for object-scoped calls)."
      ],
      [
        "uploads",
        "Query",
        "subresource flag",
        "Yes",
        "Initiates a new multipart upload."
      ],
      [
        "x-amz-storage-class",
        "Header",
        "StorageClassId",
        "Optional",
        "Storage Policy applied upon completion."
      ],
      [
        "x-amz-checksum-algorithm",
        "Header",
        "CRC32 | CRC32C | CRC64NVME | SHA1 | SHA256",
        "Optional",
        "Declares per-part and composite checksum verification algorithm."
      ],
      [
        "x-amz-server-side-encryption*",
        "Header",
        "SSE headers",
        "Optional",
        "SSE-S3, SSE-C, or SSE-KMS parameters bound to the upload session."
      ],
      [
        "x-amz-object-lock-*",
        "Header",
        "WORM headers",
        "Optional",
        "Retention mode/date and LegalHold applied to the completed version."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nx-amz-abort-date: Thu, 07 Jan 2027 00:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<InitiateMultipartUploadResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Bucket>backups</Bucket>\n  <Key>vm-disk.qcow2</Key>\n  <UploadId>mp-01941f40-a8c1-7000-8811</UploadId>\n</InitiateMultipartUploadResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "UploadId",
        "XML Body",
        "string",
        "Opaque session ID required on UploadPart, UploadPartCopy, ListParts, CompleteMultipartUpload, and AbortMultipartUpload."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Destination bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api create-multipart-upload \\\n  --bucket backups --key vm-disk.qcow2 --storage-class ZSTD_ARCHIVE --checksum-algorithm SHA256",
    "httpExample": "POST /{Bucket}/{Key+}?uploads HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "UploadPart",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-multipart",
    "groupTitle": "11.3 S3 — Multipart Uploads (Up to 5 TiB)",
    "method": "PUT",
    "uri": "/{Bucket}/{Key+}?partNumber={PartNumber}&uploadId={UploadId}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject",
    "summary": "Streams part 1..10000 of an active multipart upload with fail-closed digest verification.",
    "description": "Streams part bytes directly to bounded storage without heap aggregation, verifies Content-MD5 and/or x-amz-checksum-* incrementally, and records the durable part descriptor. Drains cleanly across SIGTERM so in-flight uploads remain completable after restart.",
    "authNotes": "Requires s3:PutObject on arn:aws:s3:::{Bucket}/{Key} (or bucket ARN for ListMultipartUploads).",
    "requestSyntax": "PUT /{Bucket}/{Key+}?partNumber={PartNumber}&uploadId={UploadId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Length: 8388608\nx-amz-checksum-sha256: <base64-sha256>\n\n<binary part stream>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket (and object key for object-scoped calls)."
      ],
      [
        "partNumber",
        "Query",
        "integer (1..10000)",
        "Yes",
        "1-based part index; uploading the same partNumber overwrites the previous uncommitted part."
      ],
      [
        "uploadId",
        "Query",
        "string",
        "Yes",
        "Active UploadId from CreateMultipartUpload."
      ],
      [
        "Content-MD5 / x-amz-checksum-*",
        "Header",
        "base64 digest",
        "Optional",
        "Per-part integrity verification digest."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "<Binary Part Stream>",
        "raw bytes",
        "Yes",
        "Part payload (5 MiB..5 GiB in S3 multi-part assemblies; last part may be any size >= 0 B)."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nETag: \"c8afdb36c52cf4727836669019e69222\"\nx-amz-checksum-sha256: <base64-sha256>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "ETag",
        "Header",
        "quoted 32-char MD5 hex",
        "Part ETag required in CompleteMultipartUpload XML."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchUpload",
        "404 Not Found",
        "uploadId does not exist, was already completed, or was aborted/expired."
      ],
      [
        "BadDigest",
        "400 Bad Request",
        "Streamed part bytes mismatched declared Content-MD5 or flexible checksum."
      ],
      [
        "InvalidArgument",
        "400 Bad Request",
        "partNumber is outside 1..10000."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api upload-part \\\n  --bucket backups --key vm-disk.qcow2 --part-number 1 --upload-id \"$UPLOAD_ID\" --body ./part-01.bin",
    "httpExample": "PUT /{Bucket}/{Key+}?partNumber={PartNumber}&uploadId={UploadId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "UploadPartCopy",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-multipart",
    "groupTitle": "11.3 S3 — Multipart Uploads (Up to 5 TiB)",
    "method": "PUT",
    "uri": "/{Bucket}/{Key+}?partNumber={PartNumber}&uploadId={UploadId}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject (source) + s3:PutObject (destination)",
    "summary": "Populates a multipart part by copying a full existing object or an exact byte range server-side.",
    "description": "Reads the full source object or x-amz-copy-source-range: bytes=start-end slice directly inside the server (used heavily by delta band patching in macOS Time Machine sparsebundles and Iceberg compaction) while honoring x-amz-copy-source-if-* preconditions.",
    "authNotes": "Requires s3:GetObject (source) + s3:PutObject (destination) on arn:aws:s3:::{Bucket}/{Key} (or bucket ARN for ListMultipartUploads).",
    "requestSyntax": "PUT /{Bucket}/{Key+}?partNumber={PartNumber}&uploadId={UploadId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-copy-source: /backups/base-disk.qcow2?versionId=v-0001\nx-amz-copy-source-range: bytes=0-8388607\nx-amz-copy-source-if-match: \"9e107d9d372bb6826bd81d3542a419d6\"",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket (and object key for object-scoped calls)."
      ],
      [
        "partNumber / uploadId",
        "Query",
        "int / string",
        "Yes",
        "Target part index (1..10000) and active UploadId."
      ],
      [
        "x-amz-copy-source",
        "Header",
        "/{SrcBucket}/{SrcKey}[?versionId=]",
        "Yes",
        "Source object and optional versionId."
      ],
      [
        "x-amz-copy-source-range",
        "Header",
        "bytes=first-last",
        "Optional",
        "Inclusive 0-based byte range to copy from the source object."
      ],
      [
        "x-amz-copy-source-if-*",
        "Header",
        "condition",
        "Optional",
        "Preconditions evaluated against the source object; failure preserves any existing part."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nx-amz-copy-source-version-id: v-0001\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<CopyPartResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <LastModified>2026-12-30T12:02:00Z</LastModified>\n  <ETag>\"c8afdb36c52cf4727836669019e69222\"</ETag>\n</CopyPartResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "CopyPartResult.ETag",
        "XML Body",
        "quoted string",
        "Computed ETag of the copied part bytes."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchUpload / NoSuchKey",
        "404 Not Found",
        "Upload session or source object not found."
      ],
      [
        "PreconditionFailed",
        "412 Precondition Failed",
        "Source condition failed; existing part on uploadId is left untouched."
      ],
      [
        "InvalidArgument / InvalidRange",
        "400 / 416",
        "x-amz-copy-source-range exceeds source object bounds."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api upload-part-copy \\\n  --bucket backups --key vm-disk.qcow2 --part-number 2 --upload-id \"$UPLOAD_ID\" \\\n  --copy-source \"backups/base-disk.qcow2\" --copy-source-range \"bytes=0-8388607\"",
    "httpExample": "PUT /{Bucket}/{Key+}?partNumber={PartNumber}&uploadId={UploadId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "CompleteMultipartUpload",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-multipart",
    "groupTitle": "11.3 S3 — Multipart Uploads (Up to 5 TiB)",
    "method": "POST",
    "uri": "/{Bucket}/{Key+}?uploadId={UploadId}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject",
    "summary": "Validates strictly ascending part numbers and ETags, stitches parts zero-copy for PLAIN or runs the policy pipeline, and commits the assembled object.",
    "description": "Verifies ascending PartNumber order, exact per-part ETag and checksum values, and minimum part size rules. For PLAIN policies (ADR 0132), links MULTIPART_PART artifacts into the committed manifest with zero payload copying; for transformed policies, commits through the configured reversible pipeline and computes the canonical composite ETag (<md5-of-part-md5s>-<N>).",
    "authNotes": "Requires s3:PutObject on arn:aws:s3:::{Bucket}/{Key} (or bucket ARN for ListMultipartUploads).",
    "requestSyntax": "POST /{Bucket}/{Key+}?uploadId={UploadId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nIf-None-Match: *\nContent-Type: application/xml\nContent-Length: 343\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<CompleteMultipartUpload xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Part>\n    <PartNumber>1</PartNumber>\n    <ETag>\"c8afdb36c52cf4727836669019e69222\"</ETag>\n  </Part>\n  <Part>\n    <PartNumber>2</PartNumber>\n    <ETag>\"d9bfdb36c52cf4727836669019e69333\"</ETag>\n  </Part>\n</CompleteMultipartUpload>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket (and object key for object-scoped calls)."
      ],
      [
        "uploadId",
        "Query",
        "string",
        "Yes",
        "Active UploadId to finalize."
      ],
      [
        "If-Match / If-None-Match",
        "Header",
        "condition",
        "Optional",
        "Conditional publication guard on the destination key."
      ],
      [
        "x-amz-checksum-*",
        "Header",
        "composite checksum",
        "Optional",
        "Expected composite full-object orchecksum-of-checksums digest."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "CompleteMultipartUpload",
        "XML Root",
        "Yes",
        "Ordered list of <Part> elements."
      ],
      [
        "Part.PartNumber",
        "integer (strictly ascending)",
        "Yes",
        "Part number matching a previously uploaded part."
      ],
      [
        "Part.ETag",
        "quoted string",
        "Yes",
        "Exact ETag returned when that part was uploaded."
      ],
      [
        "Part.ChecksumCRC32 / CRC32C / CRC64NVME / SHA1 / SHA256",
        "base64 string",
        "No",
        "Per-part flexible checksum assertion."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nx-amz-version-id: v-0010\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<CompleteMultipartUploadResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Location>http://s3.magrathea.local:8080/backups/vm-disk.qcow2</Location>\n  <Bucket>backups</Bucket>\n  <Key>vm-disk.qcow2</Key>\n  <ETag>\"8f4e2a1190bc332177a8c0192b3c4d5e-2\"</ETag>\n</CompleteMultipartUploadResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "CompleteMultipartUploadResult.ETag",
        "XML Body",
        "quoted composite ETag",
        "Canonical S3 multipart ETag with -<partCount> suffix."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchUpload",
        "404 Not Found",
        "uploadId is unknown or was aborted."
      ],
      [
        "InvalidPart",
        "400 Bad Request",
        "A referenced PartNumber was not uploaded or its ETag mismatched."
      ],
      [
        "InvalidPartOrder",
        "400 Bad Request",
        "Part entries are not in strictly ascending PartNumber order."
      ],
      [
        "EntityTooSmall",
        "400 Bad Request",
        "A non-terminal part is smaller than the 5 MiB S3 multipart minimum (when strict part sizing is active)."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api complete-multipart-upload \\\n  --bucket backups --key vm-disk.qcow2 --upload-id \"$UPLOAD_ID\" \\\n  --multipart-upload 'Parts=[{ETag=\"\\\"c8afdb...\\\"\",PartNumber=1},{ETag=\"\\\"d9bfdb...\\\"\",PartNumber=2}]'",
    "httpExample": "POST /{Bucket}/{Key+}?uploadId={UploadId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AbortMultipartUpload",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-multipart",
    "groupTitle": "11.3 S3 — Multipart Uploads (Up to 5 TiB)",
    "method": "DELETE",
    "uri": "/{Bucket}/{Key+}?uploadId={UploadId}",
    "status": "implemented-and-validated",
    "iam": "s3:AbortMultipartUpload",
    "summary": "Terminates an in-progress multipart upload and schedules fenced physical reclamation of all uploaded parts.",
    "description": "Transitions the multipart state to terminal ABORTED (so subsequent ListParts or CompleteMultipartUpload immediately return 404 NoSuchUpload) and reclaims uncommitted part artifacts via the non-waiting CAS cleanup fence.",
    "authNotes": "Requires s3:AbortMultipartUpload on arn:aws:s3:::{Bucket}/{Key} (or bucket ARN for ListMultipartUploads).",
    "requestSyntax": "DELETE /{Bucket}/{Key+}?uploadId={UploadId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket (and object key for object-scoped calls)."
      ],
      [
        "uploadId",
        "Query",
        "string",
        "Yes",
        "Active UploadId to abort."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchUpload",
        "404 Not Found",
        "uploadId does not exist or was already completed."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api abort-multipart-upload \\\n  --bucket backups --key vm-disk.qcow2 --upload-id \"$UPLOAD_ID\"",
    "httpExample": "DELETE /{Bucket}/{Key+}?uploadId={UploadId} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "ListParts",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-multipart",
    "groupTitle": "11.3 S3 — Multipart Uploads (Up to 5 TiB)",
    "method": "GET",
    "uri": "/{Bucket}/{Key+}?uploadId={UploadId}&max-parts={MaxParts}&part-number-marker={Marker}",
    "status": "implemented-and-validated",
    "iam": "s3:ListMultipartUploadParts",
    "summary": "Lists committed parts (PartNumber, LastModified, ETag, Size, Checksums) for an active multipart upload.",
    "description": "Reads bounded pages from MultipartUploadStateStore (or Ratis consensus state in cluster mode). Returns 404 NoSuchUpload immediately if the upload has been aborted or expired.",
    "authNotes": "Requires s3:ListMultipartUploadParts on arn:aws:s3:::{Bucket}/{Key} (or bucket ARN for ListMultipartUploads).",
    "requestSyntax": "GET /{Bucket}/{Key+}?uploadId={UploadId}&max-parts={MaxParts}&part-number-marker={Marker} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket (and object key for object-scoped calls)."
      ],
      [
        "uploadId",
        "Query",
        "string",
        "Yes",
        "Active UploadId."
      ],
      [
        "max-parts",
        "Query",
        "integer (1..1000)",
        "Optional",
        "Maximum parts returned in this page."
      ],
      [
        "part-number-marker",
        "Query",
        "integer",
        "Optional",
        "Lists parts with PartNumber strictly greater than marker."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListPartsResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Bucket>backups</Bucket>\n  <Key>vm-disk.qcow2</Key>\n  <UploadId>mp-01941f40-a8c1-7000-8811</UploadId>\n  <StorageClass>ZSTD_ARCHIVE</StorageClass>\n  <IsTruncated>false</IsTruncated>\n  <Part>\n    <PartNumber>1</PartNumber>\n    <LastModified>2026-12-30T12:01:00Z</LastModified>\n    <ETag>\"c8afdb36c52cf4727836669019e69222\"</ETag>\n    <Size>8388608</Size>\n  </Part>\n</ListPartsResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Part",
        "XML List",
        "Part summary",
        "PartNumber, LastModified, ETag, Size, and optional Checksum* fields."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchUpload",
        "404 Not Found",
        "uploadId does not exist or is in terminal aborted/completed state."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api list-parts \\\n  --bucket backups --key vm-disk.qcow2 --upload-id \"$UPLOAD_ID\"",
    "httpExample": "GET /{Bucket}/{Key+}?uploadId={UploadId}&max-parts={MaxParts}&part-number-marker={Marker} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "ListMultipartUploads",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-multipart",
    "groupTitle": "11.3 S3 — Multipart Uploads (Up to 5 TiB)",
    "method": "GET",
    "uri": "/{Bucket}?uploads&prefix={Prefix}&delimiter={Delimiter}&key-marker={KeyMarker}&upload-id-marker={IdMarker}&max-uploads={MaxUploads}",
    "status": "implemented-and-validated",
    "iam": "s3:ListBucketMultipartUploads",
    "summary": "Lists in-progress (uncompleted, non-aborted) multipart upload sessions in a bucket.",
    "description": "Returns active multipart sessions ordered by key and initiation time, supporting prefix/delimiter grouping and compound key-marker + upload-id-marker pagination.",
    "authNotes": "Requires s3:ListBucketMultipartUploads on arn:aws:s3:::{Bucket}/{Key} (or bucket ARN for ListMultipartUploads).",
    "requestSyntax": "GET /{Bucket}?uploads&prefix={Prefix}&delimiter={Delimiter}&key-marker={KeyMarker}&upload-id-marker={IdMarker}&max-uploads={MaxUploads} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket (and object key for object-scoped calls)."
      ],
      [
        "uploads",
        "Query",
        "subresource flag",
        "Yes",
        "Selects bucket-wide active multipart upload listing."
      ],
      [
        "prefix / delimiter / max-uploads",
        "Query",
        "string / int",
        "Optional",
        "Key filter and page limit (default 1000)."
      ],
      [
        "key-marker / upload-id-marker",
        "Query",
        "string",
        "Optional",
        "Pagination cursors from a truncated response."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListMultipartUploadsResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Bucket>backups</Bucket>\n  <IsTruncated>false</IsTruncated>\n  <Upload>\n    <Key>vm-disk.qcow2</Key>\n    <UploadId>mp-01941f40-a8c1-7000-8811</UploadId>\n    <StorageClass>ZSTD_ARCHIVE</StorageClass>\n    <Initiated>2026-12-30T12:00:00Z</Initiated>\n  </Upload>\n</ListMultipartUploadsResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Upload",
        "XML List",
        "Session summary",
        "Key, UploadId, Initiator, Owner, StorageClass, and Initiated timestamp."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api list-multipart-uploads --bucket backups",
    "httpExample": "GET /{Bucket}?uploads&prefix={Prefix}&delimiter={Delimiter}&key-marker={KeyMarker}&upload-id-marker={IdMarker}&max-uploads={MaxUploads} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetObjectAcl",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-object-governance",
    "groupTitle": "11.4 S3 — Object ACLs, Tagging, Retention & WORM Legal Hold",
    "method": "GET",
    "uri": "/{Bucket}/{Key+}?acl&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObjectAcl (or s3:GetObjectVersionAcl / READ_ACP ACL grant)",
    "summary": "Returns the AccessControlPolicy XML grants stored in the object version's YAML ACL sidecar.",
    "description": "Reads the durable .acl.yaml sidecar for the target object or version (synthesizing the canonical owner FULL_CONTROL policy when BucketOwnerEnforced is active).",
    "authNotes": "Requires s3:GetObjectAcl (or s3:GetObjectVersionAcl / READ_ACP ACL grant) on arn:aws:s3:::{Bucket}/{Key}.",
    "requestSyntax": "GET /{Bucket}/{Key+}?acl&versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and object key."
      ],
      [
        "acl",
        "Query",
        "subresource flag",
        "Yes",
        "Selects object ACL retrieval."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Specific version ID."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<AccessControlPolicy xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Owner><ID>magrathea-owner</ID><DisplayName>magrathea</DisplayName></Owner>\n  <AccessControlList>\n    <Grant>\n      <Grantee xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:type=\"CanonicalUser\">\n        <ID>magrathea-owner</ID>\n      </Grantee>\n      <Permission>FULL_CONTROL</Permission>\n    </Grant>\n  </AccessControlList>\n</AccessControlPolicy>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "AccessControlList.Grant",
        "XML List",
        "Grant",
        "Grantee (CanonicalUser or Group URI) and Permission (FULL_CONTROL, READ, WRITE, READ_ACP, WRITE_ACP)."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchKey / NoSuchVersion",
        "404 Not Found",
        "Target object or version does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-object-acl \\\n  --bucket team-files --key shared/readme.md",
    "httpExample": "GET /{Bucket}/{Key+}?acl&versionId={VersionId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutObjectAcl",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-object-governance",
    "groupTitle": "11.4 S3 — Object ACLs, Tagging, Retention & WORM Legal Hold",
    "method": "PUT",
    "uri": "/{Bucket}/{Key+}?acl&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObjectAcl (or s3:PutObjectVersionAcl / WRITE_ACP ACL grant)",
    "summary": "Sets a Canned ACL (x-amz-acl) or explicit XML AccessControlPolicy on an object version and persists it as a .acl.yaml sidecar.",
    "description": "Validates grantees and permission tokens fail-closed, checks Bucket PublicAccessBlock (BlockPublicAcls) and ObjectOwnership (rejecting mutations with 400 AccessControlListNotSupported when BucketOwnerEnforced is active), and atomically writes the YAML ACL sidecar.",
    "authNotes": "Requires s3:PutObjectAcl (or s3:PutObjectVersionAcl / WRITE_ACP ACL grant) on arn:aws:s3:::{Bucket}/{Key}.",
    "requestSyntax": "PUT /{Bucket}/{Key+}?acl&versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-acl: private|public-read|public-read-write|authenticated-read|bucket-owner-read|bucket-owner-full-control\nContent-Type: application/xml\nContent-Length: 410\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<AccessControlPolicy xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Owner><ID>magrathea-owner</ID></Owner>\n  <AccessControlList>\n    <Grant>\n      <Grantee xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:type=\"CanonicalUser\">\n        <ID>auditor-principal</ID>\n      </Grantee>\n      <Permission>READ</Permission>\n    </Grant>\n  </AccessControlList>\n</AccessControlPolicy>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and object key."
      ],
      [
        "acl",
        "Query",
        "subresource flag",
        "Yes",
        "Selects object ACL mutation."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Specific version ID."
      ],
      [
        "x-amz-acl",
        "Header",
        "7 Canned ACLs",
        "Conditional",
        "Mutually exclusive with an XML body; sets a predefined Canned ACL."
      ],
      [
        "x-amz-grant-read / write / read-acp / write-acp / full-control",
        "Header",
        "id=\"...\", uri=\"...\"",
        "Optional",
        "Header-based explicit grants."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "AccessControlPolicy.Owner.ID",
        "string",
        "Yes (when XML body used)",
        "Canonical owner ID."
      ],
      [
        "AccessControlList.Grant",
        "Grantee + Permission",
        "Yes (when XML body used)",
        "Permission in FULL_CONTROL | READ | WRITE | READ_ACP | WRITE_ACP."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "AccessControlListNotSupported",
        "400 Bad Request",
        "Bucket has ObjectOwnership=BucketOwnerEnforced."
      ],
      [
        "MalformedACLError",
        "400 Bad Request",
        "XML body or grant header contains an unknown permission or malformed Grantee."
      ],
      [
        "AccessDenied",
        "403 Forbidden",
        "BlockPublicAcls=true and the requested ACL grants public AllUsers/AuthenticatedUsers access."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-object-acl \\\n  --bucket legacy-share --key public/logo.png --acl public-read",
    "httpExample": "PUT /{Bucket}/{Key+}?acl&versionId={VersionId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetObjectTagging",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-object-governance",
    "groupTitle": "11.4 S3 — Object ACLs, Tagging, Retention & WORM Legal Hold",
    "method": "GET",
    "uri": "/{Bucket}/{Key+}?tagging&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObjectTagging (or s3:GetObjectVersionTagging)",
    "summary": "Returns the TagSet associated with an object or specific historical versionId.",
    "description": "Reads version-isolated tags from durable metadata storage; unknown versionId or Delete Marker targets fail closed with 404 NoSuchVersion / 405 MethodNotAllowed.",
    "authNotes": "Requires s3:GetObjectTagging (or s3:GetObjectVersionTagging) on arn:aws:s3:::{Bucket}/{Key}.",
    "requestSyntax": "GET /{Bucket}/{Key+}?tagging&versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and object key."
      ],
      [
        "tagging",
        "Query",
        "subresource flag",
        "Yes",
        "Selects object tag retrieval."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Target version ID."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<Tagging xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <TagSet>\n    <Tag><Key>department</Key><Value>finance</Value></Tag>\n    <Tag><Key>classification</Key><Value>confidential</Value></Tag>\n  </TagSet>\n</Tagging>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "TagSet.Tag",
        "XML List",
        "Key + Value",
        "Up to 10 UTF-8 key/value pairs (Key <= 128 chars, Value <= 256 chars)."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchKey / NoSuchVersion",
        "404 Not Found",
        "Target object or version does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-object-tagging \\\n  --bucket compliance-vault --key reports/2026-annual.pdf",
    "httpExample": "GET /{Bucket}/{Key+}?tagging&versionId={VersionId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutObjectTagging",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-object-governance",
    "groupTitle": "11.4 S3 — Object ACLs, Tagging, Retention & WORM Legal Hold",
    "method": "PUT",
    "uri": "/{Bucket}/{Key+}?tagging&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObjectTagging (or s3:PutObjectVersionTagging)",
    "summary": "Replaces the entire TagSet on an object or specific versionId and updates SecondaryObjectMetadataIndex.",
    "description": "Enforces AWS S3 tag cardinality (<= 10 tags), unique keys, and Unicode length bounds (Key <= 128 chars, Value <= 256 chars), updates SecondaryObjectMetadataIndex for <20 ms ?search= queries, and emits s3:ObjectTagging:Put notifications.",
    "authNotes": "Requires s3:PutObjectTagging (or s3:PutObjectVersionTagging) on arn:aws:s3:::{Bucket}/{Key}.",
    "requestSyntax": "PUT /{Bucket}/{Key+}?tagging&versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-MD5: <base64-md5>\nContent-Type: application/xml\nContent-Length: 189\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<Tagging xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <TagSet>\n    <Tag><Key>department</Key><Value>finance</Value></Tag>\n  </TagSet>\n</Tagging>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and object key."
      ],
      [
        "tagging",
        "Query",
        "subresource flag",
        "Yes",
        "Selects object tag replacement."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Target version ID."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "Tagging.TagSet",
        "Container",
        "Yes",
        "Required TagSet container (may be empty <TagSet/> to clear tags; missing TagSet fails closed with 400 MalformedXML per ADR 0120)."
      ],
      [
        "Tag.Key / Tag.Value",
        "UTF-8 string",
        "Yes",
        "1..128 char Key and 0..256 char Value."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "x-amz-version-id",
        "Header",
        "string",
        "Version ID whose tags were updated."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Missing <TagSet> element or invalid XML."
      ],
      [
        "InvalidTag",
        "400 Bad Request",
        "More than 10 tags, duplicate Tag Key, Key > 128 chars, Value > 256 chars, or aws: reserved prefix."
      ],
      [
        "NoSuchKey / NoSuchVersion",
        "404 Not Found",
        "Target object or versionId does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-object-tagging \\\n  --bucket compliance-vault --key reports/2026-annual.pdf \\\n  --tagging 'TagSet=[{Key=department,Value=finance}]'",
    "httpExample": "PUT /{Bucket}/{Key+}?tagging&versionId={VersionId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteObjectTagging",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-object-governance",
    "groupTitle": "11.4 S3 — Object ACLs, Tagging, Retention & WORM Legal Hold",
    "method": "DELETE",
    "uri": "/{Bucket}/{Key+}?tagging&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:DeleteObjectTagging (or s3:DeleteObjectVersionTagging)",
    "summary": "Removes all tags from an object or specific historical versionId.",
    "description": "Clears the version's tag set, updates SecondaryObjectMetadataIndex, and emits s3:ObjectTagging:Delete event notifications.",
    "authNotes": "Requires s3:DeleteObjectTagging (or s3:DeleteObjectVersionTagging) on arn:aws:s3:::{Bucket}/{Key}.",
    "requestSyntax": "DELETE /{Bucket}/{Key+}?tagging&versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and object key."
      ],
      [
        "tagging",
        "Query",
        "subresource flag",
        "Yes",
        "Selects tag set removal."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Target version ID."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "x-amz-version-id",
        "Header",
        "string",
        "Version ID whose tags were cleared."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchKey / NoSuchVersion",
        "404 Not Found",
        "Target object or versionId does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api delete-object-tagging \\\n  --bucket compliance-vault --key reports/2026-annual.pdf",
    "httpExample": "DELETE /{Bucket}/{Key+}?tagging&versionId={VersionId} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetObjectLegalHold",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-object-governance",
    "groupTitle": "11.4 S3 — Object ACLs, Tagging, Retention & WORM Legal Hold",
    "method": "GET",
    "uri": "/{Bucket}/{Key+}?legal-hold&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObjectLegalHold",
    "summary": "Retrieves the regulatory WORM Legal Hold status (ON or OFF) for an object version in an Object-Lock-enabled bucket.",
    "description": "Enforces validateDataPlaneAccess (s3:GetObjectLegalHold), verifies that the bucket has WORM Object Lock enabled, and returns the version's regulatory LegalHold XML. Strictly isolated from temporary cooperative WebDAV/SMB editing leases (ADR 0146).",
    "authNotes": "Requires s3:GetObjectLegalHold on arn:aws:s3:::{Bucket}/{Key}.",
    "requestSyntax": "GET /{Bucket}/{Key+}?legal-hold&versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and object key."
      ],
      [
        "legal-hold",
        "Query",
        "subresource flag",
        "Yes",
        "Selects regulatory WORM Legal Hold inspection."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Specific object version ID (defaults to current live version)."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<LegalHold xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Status>ON</Status>\n</LegalHold>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "LegalHold.Status",
        "XML Body",
        "ON | OFF",
        "Current regulatory litigation hold state."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "InvalidRequest / ObjectLockConfigurationNotFoundError",
        "400 / 404",
        "Target bucket does not have WORM Object Lock enabled."
      ],
      [
        "NoSuchKey / NoSuchVersion",
        "404 Not Found",
        "Target object or versionId does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-object-legal-hold \\\n  --bucket compliance-vault --key reports/2026-annual.pdf",
    "httpExample": "GET /{Bucket}/{Key+}?legal-hold&versionId={VersionId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutObjectLegalHold",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-object-governance",
    "groupTitle": "11.4 S3 — Object ACLs, Tagging, Retention & WORM Legal Hold",
    "method": "PUT",
    "uri": "/{Bucket}/{Key+}?legal-hold&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObjectLegalHold",
    "summary": "Applies or releases an indefinite regulatory WORM Legal Hold (ON or OFF) on a specific object version.",
    "description": "Regulatory compliance control (SEC 17a-4 / FINRA / CFTC) strictly separated from cooperative WebDAV LOCK/UNLOCK and SMB file leases (ADR 0146). Enforces s3:PutObjectLegalHold via validateDataPlaneAccess, requires an Object-Lock-enabled bucket, and validates <Status> fail-closed: anything other than exact 'ON' or 'OFF' is rejected with 400 MalformedXML so malformed requests can never silently strip an active hold. While ON, permanent version deletion and WebDAV/SMB writes/unlocks are blocked even if retention has expired and even if x-amz-bypass-governance-retention is passed.",
    "authNotes": "Requires s3:PutObjectLegalHold on arn:aws:s3:::{Bucket}/{Key}.",
    "requestSyntax": "PUT /{Bucket}/{Key+}?legal-hold&versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-MD5: <base64-md5>\nContent-Type: application/xml\nContent-Length: 133\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<LegalHold xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Status>ON</Status>\n</LegalHold>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and object key."
      ],
      [
        "legal-hold",
        "Query",
        "subresource flag",
        "Yes",
        "Selects regulatory WORM Legal Hold mutation."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Specific object version ID to freeze or release."
      ],
      [
        "Content-MD5 / x-amz-checksum-*",
        "Header",
        "base64 digest",
        "Optional",
        "Integrity checksum of the LegalHold XML payload."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "LegalHold",
        "XML Root",
        "Yes",
        "Root element in http://s3.amazonaws.com/doc/2006-03-01/ namespace."
      ],
      [
        "Status",
        "ON | OFF",
        "Yes",
        "Exact uppercase 'ON' or 'OFF'. Missing, empty, lowercase, or unknown values fail closed with 400 MalformedXML."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "XML body is missing, malformed, or <Status> is not strictly 'ON' or 'OFF'."
      ],
      [
        "InvalidRequest",
        "400 Bad Request",
        "Bucket was not created with WORM Object Lock enabled."
      ],
      [
        "NoSuchKey / NoSuchVersion",
        "404 Not Found",
        "Target object or versionId does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-object-legal-hold \\\n  --bucket compliance-vault --key reports/2026-annual.pdf \\\n  --version-id \"v-0001\" --legal-hold Status=ON",
    "httpExample": "PUT /{Bucket}/{Key+}?legal-hold&versionId={VersionId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetObjectRetention",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-object-governance",
    "groupTitle": "11.4 S3 — Object ACLs, Tagging, Retention & WORM Legal Hold",
    "method": "GET",
    "uri": "/{Bucket}/{Key+}?retention&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObjectRetention",
    "summary": "Retrieves the WORM Object Lock Retention mode (GOVERNANCE or COMPLIANCE) and RetainUntilDate of an object version.",
    "description": "Returns the explicit per-version retention or the inherited bucket default retention persisted at commit time.",
    "authNotes": "Requires s3:GetObjectRetention on arn:aws:s3:::{Bucket}/{Key}.",
    "requestSyntax": "GET /{Bucket}/{Key+}?retention&versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and object key."
      ],
      [
        "retention",
        "Query",
        "subresource flag",
        "Yes",
        "Selects WORM retention retrieval."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Target version ID."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<Retention xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Mode>COMPLIANCE</Mode>\n  <RetainUntilDate>2030-01-01T00:00:00Z</RetainUntilDate>\n</Retention>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Retention.Mode",
        "XML Body",
        "GOVERNANCE | COMPLIANCE",
        "Active WORM protection level."
      ],
      [
        "Retention.RetainUntilDate",
        "XML Body",
        "ISO-8601 UTC timestamp",
        "Timestamp until which the version is immutable."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchObjectLockConfiguration",
        "404 Not Found",
        "No retention period is configured on this object version."
      ],
      [
        "InvalidRequest",
        "400 Bad Request",
        "Bucket does not have WORM Object Lock enabled."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-object-retention \\\n  --bucket compliance-vault --key reports/2026-annual.pdf",
    "httpExample": "GET /{Bucket}/{Key+}?retention&versionId={VersionId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutObjectRetention",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-object-governance",
    "groupTitle": "11.4 S3 — Object ACLs, Tagging, Retention & WORM Legal Hold",
    "method": "PUT",
    "uri": "/{Bucket}/{Key+}?retention&versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObjectRetention (+ s3:BypassGovernanceRetention to shorten GOVERNANCE)",
    "summary": "Sets or extends WORM GOVERNANCE or COMPLIANCE retention on an object version.",
    "description": "Enforces strict WORM monotonicity: COMPLIANCE retention can only be extended to a later RetainUntilDate and can NEVER be shortened, cleared, or downgraded even by the root principal. GOVERNANCE retention can only be shortened or cleared when x-amz-bypass-governance-retention: true is passed by a caller holding s3:BypassGovernanceRetention.",
    "authNotes": "Requires s3:PutObjectRetention (+ s3:BypassGovernanceRetention to shorten GOVERNANCE) on arn:aws:s3:::{Bucket}/{Key}.",
    "requestSyntax": "PUT /{Bucket}/{Key+}?retention&versionId={VersionId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-bypass-governance-retention: true|false\nContent-Type: application/xml\nContent-Length: 195\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<Retention xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Mode>COMPLIANCE</Mode>\n  <RetainUntilDate>2030-01-01T00:00:00Z</RetainUntilDate>\n</Retention>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and object key."
      ],
      [
        "retention",
        "Query",
        "subresource flag",
        "Yes",
        "Selects WORM retention configuration."
      ],
      [
        "versionId",
        "Query",
        "string",
        "Optional",
        "Specific version ID."
      ],
      [
        "x-amz-bypass-governance-retention",
        "Header",
        "boolean",
        "Optional",
        "Required to shorten or remove an existing GOVERNANCE retention window."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "Retention.Mode",
        "GOVERNANCE | COMPLIANCE",
        "Yes",
        "WORM enforcement mode."
      ],
      [
        "Retention.RetainUntilDate",
        "ISO-8601 UTC future timestamp",
        "Yes",
        "Must be in the future (unless clearing GOVERNANCE with bypass)."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "AccessDenied",
        "403 Forbidden",
        "Attempted to shorten/downgrade COMPLIANCE retention, or attempted to shorten GOVERNANCE retention without bypass header + permission."
      ],
      [
        "InvalidArgument / MalformedXML",
        "400 Bad Request",
        "RetainUntilDate is in the past or Mode is invalid."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-object-retention \\\n  --bucket compliance-vault --key reports/2026-annual.pdf \\\n  --retention '{\"Mode\":\"COMPLIANCE\",\"RetainUntilDate\":\"2030-01-01T00:00:00Z\"}'",
    "httpExample": "PUT /{Bucket}/{Key+}?retention&versionId={VersionId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketAcl",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "GET",
    "uri": "/{Bucket}?acl",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketAcl",
    "summary": "Returns the bucket's AccessControlPolicy XML grants.",
    "description": "Reads the bucket's ACL grants from durable BucketConfig (or owner-only policy when BucketOwnerEnforced is active).",
    "authNotes": "Requires s3:GetBucketAcl on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?acl HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "acl",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?acl bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<AccessControlPolicy xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Owner><ID>magrathea-owner</ID></Owner>\n  <AccessControlList>\n    <Grant>\n      <Grantee xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:type=\"CanonicalUser\">\n        <ID>magrathea-owner</ID>\n      </Grantee>\n      <Permission>FULL_CONTROL</Permission>\n    </Grant>\n  </AccessControlList>\n</AccessControlPolicy>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "AccessControlList.Grant",
        "XML List",
        "Grant",
        "Bucket-level Grantee and Permission."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-bucket-acl --bucket team-files",
    "httpExample": "GET /{Bucket}?acl HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketAcl",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "PUT",
    "uri": "/{Bucket}?acl",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketAcl",
    "summary": "Replaces a bucket's ACL via Canned ACL header or explicit AccessControlPolicy XML.",
    "description": "Supports all bucket Canned ACLs (private, public-read, public-read-write, authenticated-read, log-delivery-write) and explicit XML grants. Rejected with 400 AccessControlListNotSupported when ObjectOwnership is BucketOwnerEnforced, and with 403 AccessDenied when BlockPublicAcls=true blocks a public grant.",
    "authNotes": "Requires s3:PutBucketAcl on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?acl HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-acl: private|public-read|public-read-write|authenticated-read|log-delivery-write\nContent-Type: application/xml\nContent-Length: 415\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<AccessControlPolicy xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Owner><ID>magrathea-owner</ID></Owner>\n  <AccessControlList>\n    <Grant>\n      <Grantee xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:type=\"Group\">\n        <URI>http://acs.amazonaws.com/groups/s3/LogDelivery</URI>\n      </Grantee>\n      <Permission>WRITE</Permission>\n    </Grant>\n  </AccessControlList>\n</AccessControlPolicy>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "acl",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?acl bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "AccessControlPolicy",
        "XML Root (or x-amz-acl header)",
        "Conditional",
        "Owner + AccessControlList grants."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "AccessControlListNotSupported",
        "400 Bad Request",
        "Bucket uses BucketOwnerEnforced ownership."
      ],
      [
        "MalformedACLError",
        "400 Bad Request",
        "Invalid Grantee or Permission."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-bucket-acl \\\n  --bucket access-logs --acl log-delivery-write",
    "httpExample": "PUT /{Bucket}?acl HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketPolicy",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "GET",
    "uri": "/{Bucket}?policy",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketPolicy",
    "summary": "Returns the IAM resource-based JSON Bucket Policy attached to the bucket.",
    "description": "Returns the stored 2012-10-17 JSON policy document as application/json.",
    "authNotes": "Requires s3:GetBucketPolicy on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?policy HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "policy",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?policy bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Sid\": \"DenyUnencrypted\",\n      \"Effect\": \"Deny\",\n      \"Principal\": \"*\",\n      \"Action\": \"s3:PutObject\",\n      \"Resource\": \"arn:aws:s3:::compliance-vault/*\",\n      \"Condition\": {\n        \"StringNotEquals\": {\n          \"s3:x-amz-server-side-encryption\": \"AES256\"\n        }\n      }\n    }\n  ]\n}",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Policy JSON",
        "JSON Body",
        "IAM Policy Document",
        "Stored 2012-10-17 bucket policy."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucketPolicy",
        "404 Not Found",
        "No bucket policy is attached to this bucket."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-bucket-policy --bucket compliance-vault",
    "httpExample": "GET /{Bucket}?policy HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketPolicy",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "PUT",
    "uri": "/{Bucket}?policy",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketPolicy",
    "summary": "Validates and attaches an AWS IAM 2012-10-17 JSON Bucket Policy to the bucket.",
    "description": "Validates Policy Version ('2012-10-17' or '2008-10-17', ADR 0115), rejects unknown Principal types (ADR 0114) and partial Principal wildcards (ADR 0113), checks BlockPublicPolicy when x-amz-confirm-remove-self-bucket-access / public statements are submitted, and enforces Allow/Deny + Condition operators on every subsequent request.",
    "authNotes": "Requires s3:PutBucketPolicy on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?policy HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nx-amz-confirm-remove-self-bucket-access: false\nContent-Type: application/xml\nContent-Length: 346\n\n{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Principal\": {\n        \"AWS\": \"arn:aws:iam::000000000000:user/analyst\"\n      },\n      \"Action\": [\n        \"s3:GetObject\",\n        \"s3:ListBucket\"\n      ],\n      \"Resource\": [\n        \"arn:aws:s3:::analytics\",\n        \"arn:aws:s3:::analytics/*\"\n      ]\n    }\n  ]\n}",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "policy",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?policy bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "Version",
        "string ('2012-10-17')",
        "Yes",
        "IAM policy language version."
      ],
      [
        "Statement[]",
        "Array<Statement>",
        "Yes",
        "Effect (Allow|Deny), Principal, Action, Resource, and optional Condition map."
      ]
    ],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedPolicy",
        "400 Bad Request",
        "Invalid JSON, unsupported Version, partial wildcard Principal, or mismatched bucket ARN in Resource."
      ],
      [
        "AccessDenied",
        "403 Forbidden",
        "BlockPublicPolicy=true rejected a public Principal: '*' Allow statement."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-bucket-policy \\\n  --bucket analytics --policy file://bucket-policy.json",
    "httpExample": "PUT /{Bucket}?policy HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "DeleteBucketPolicy",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "DELETE",
    "uri": "/{Bucket}?policy",
    "status": "implemented-and-validated",
    "iam": "s3:DeleteBucketPolicy",
    "summary": "Removes the IAM JSON Bucket Policy from the bucket.",
    "description": "Atomically clears the stored bucket policy while preserving ACLs, OwnershipControls, and PublicAccessBlock.",
    "authNotes": "Requires s3:DeleteBucketPolicy on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?policy HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "policy",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?policy bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api delete-bucket-policy --bucket analytics",
    "httpExample": "DELETE /{Bucket}?policy HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetBucketPolicyStatus",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "GET",
    "uri": "/{Bucket}?policyStatus",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketPolicyStatus",
    "summary": "Evaluates whether the bucket's current policy and ACLs render the bucket public (<IsPublic>true|false</IsPublic>).",
    "description": "Analyzes stored Bucket Policy statements, Canned/XML ACL grants, and effective PublicAccessBlock flags to report truthful public exposure status.",
    "authNotes": "Requires s3:GetBucketPolicyStatus on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?policyStatus HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "policyStatus",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?policyStatus bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<PolicyStatus xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <IsPublic>false</IsPublic>\n</PolicyStatus>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "PolicyStatus.IsPublic",
        "XML Body",
        "boolean",
        "true if unauthenticated or wildcard principals are granted access without mitigating conditions or PublicAccessBlock."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucketPolicy",
        "404 Not Found",
        "No policy is attached to the bucket."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-bucket-policy-status --bucket compliance-vault",
    "httpExample": "GET /{Bucket}?policyStatus HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketOwnershipControls",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "GET",
    "uri": "/{Bucket}?ownershipControls",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketOwnershipControls",
    "summary": "Returns the ObjectOwnership rule (BucketOwnerEnforced, BucketOwnerPreferred, or ObjectWriter) for the bucket.",
    "description": "Reads durable OwnershipControls from BucketConfig.",
    "authNotes": "Requires s3:GetBucketOwnershipControls on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?ownershipControls HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "ownershipControls",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?ownershipControls bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<OwnershipControls xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Rule><ObjectOwnership>BucketOwnerEnforced</ObjectOwnership></Rule>\n</OwnershipControls>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Rule.ObjectOwnership",
        "XML Body",
        "BucketOwnerEnforced | BucketOwnerPreferred | ObjectWriter",
        "Active ownership and ACL enablement mode."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "OwnershipControlsNotFoundError",
        "404 Not Found",
        "Explicit ownership controls were deleted or not set."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-bucket-ownership-controls \\\n  --bucket compliance-vault",
    "httpExample": "GET /{Bucket}?ownershipControls HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketOwnershipControls",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "PUT",
    "uri": "/{Bucket}?ownershipControls",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketOwnershipControls",
    "summary": "Sets ObjectOwnership (e.g. BucketOwnerEnforced to disable all legacy ACLs bucket-wide).",
    "description": "Setting BucketOwnerEnforced immediately disables bucket and object ACL mutations (returning 400 AccessControlListNotSupported on PutBucketAcl/PutObjectAcl) and makes the bucket owner the sole owner of every object.",
    "authNotes": "Requires s3:PutBucketOwnershipControls on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?ownershipControls HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 197\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<OwnershipControls xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Rule><ObjectOwnership>BucketOwnerEnforced</ObjectOwnership></Rule>\n</OwnershipControls>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "ownershipControls",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?ownershipControls bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "OwnershipControls.Rule.ObjectOwnership",
        "enum",
        "Yes",
        "BucketOwnerEnforced (recommended), BucketOwnerPreferred, or ObjectWriter."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Unknown ObjectOwnership value."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-bucket-ownership-controls \\\n  --bucket compliance-vault --ownership-controls 'Rules=[{ObjectOwnership=BucketOwnerEnforced}]'",
    "httpExample": "PUT /{Bucket}?ownershipControls HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketOwnershipControls",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "DELETE",
    "uri": "/{Bucket}?ownershipControls",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketOwnershipControls",
    "summary": "Removes explicit OwnershipControls from the bucket, reverting to ObjectWriter ACL-compatible mode.",
    "description": "Clears the OwnershipControls rule in durable BucketConfig.",
    "authNotes": "Requires s3:PutBucketOwnershipControls on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?ownershipControls HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "ownershipControls",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?ownershipControls bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api delete-bucket-ownership-controls \\\n  --bucket legacy-share",
    "httpExample": "DELETE /{Bucket}?ownershipControls HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetPublicAccessBlock",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "GET",
    "uri": "/{Bucket}?publicAccessBlock",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketPublicAccessBlock",
    "summary": "Returns the four PublicAccessBlock guardrails configured on the bucket.",
    "description": "Returns BlockPublicAcls, IgnorePublicAcls, BlockPublicPolicy, and RestrictPublicBuckets flags.",
    "authNotes": "Requires s3:GetBucketPublicAccessBlock on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?publicAccessBlock HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "publicAccessBlock",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?publicAccessBlock bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<PublicAccessBlockConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <BlockPublicAcls>true</BlockPublicAcls>\n  <IgnorePublicAcls>true</IgnorePublicAcls>\n  <BlockPublicPolicy>true</BlockPublicPolicy>\n  <RestrictPublicBuckets>true</RestrictPublicBuckets>\n</PublicAccessBlockConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "BlockPublicAcls / IgnorePublicAcls / BlockPublicPolicy / RestrictPublicBuckets",
        "XML Body",
        "boolean",
        "Four independent public-exposure guardrails."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchPublicAccessBlockConfiguration",
        "404 Not Found",
        "No PublicAccessBlock configuration exists on this bucket."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-public-access-block --bucket compliance-vault",
    "httpExample": "GET /{Bucket}?publicAccessBlock HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutPublicAccessBlock",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "PUT",
    "uri": "/{Bucket}?publicAccessBlock",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketPublicAccessBlock",
    "summary": "Enforces BlockPublicAcls, IgnorePublicAcls, BlockPublicPolicy, and RestrictPublicBuckets at runtime.",
    "description": "Persists and immediately enforces all four flags across PutBucketAcl, PutObjectAcl, PutObject, PutBucketPolicy, and anonymous/cross-account data-plane reads.",
    "authNotes": "Requires s3:PutBucketPublicAccessBlock on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?publicAccessBlock HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 339\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<PublicAccessBlockConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <BlockPublicAcls>true</BlockPublicAcls>\n  <IgnorePublicAcls>true</IgnorePublicAcls>\n  <BlockPublicPolicy>true</BlockPublicPolicy>\n  <RestrictPublicBuckets>true</RestrictPublicBuckets>\n</PublicAccessBlockConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "publicAccessBlock",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?publicAccessBlock bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "BlockPublicAcls",
        "boolean",
        "No",
        "Rejects new public ACLs with 403 AccessDenied."
      ],
      [
        "IgnorePublicAcls",
        "boolean",
        "No",
        "Ignores all existing public ACL grants during authorization."
      ],
      [
        "BlockPublicPolicy",
        "boolean",
        "No",
        "Rejects PutBucketPolicy documents that grant public access."
      ],
      [
        "RestrictPublicBuckets",
        "boolean",
        "No",
        "Restricts buckets with public policies to authenticated authorized principals only."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Invalid XML body."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-public-access-block \\\n  --bucket compliance-vault \\\n  --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true",
    "httpExample": "PUT /{Bucket}?publicAccessBlock HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeletePublicAccessBlock",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "DELETE",
    "uri": "/{Bucket}?publicAccessBlock",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketPublicAccessBlock",
    "summary": "Removes the bucket's PublicAccessBlock configuration.",
    "description": "Clears the bucket-level PublicAccessBlock document.",
    "authNotes": "Requires s3:PutBucketPublicAccessBlock on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?publicAccessBlock HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "publicAccessBlock",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?publicAccessBlock bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api delete-public-access-block --bucket legacy-share",
    "httpExample": "DELETE /{Bucket}?publicAccessBlock HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetBucketAbac",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "GET",
    "uri": "/{Bucket}?abac",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketAbac",
    "summary": "Returns the Attribute-Based Access Control (ABAC) tag-matching policy configured on the bucket.",
    "description": "Reads the bucket's ABAC configuration governing required principal-to-object/bucket tag alignment.",
    "authNotes": "Requires s3:GetBucketAbac on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?abac HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "abac",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?abac bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<AbacConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Status>Enabled</Status>\n  <RequiredTagKeys><TagKey>department</TagKey></RequiredTagKeys>\n</AbacConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Status / RequiredTagKeys",
        "XML Body",
        "Enabled|Disabled + List<TagKey>",
        "Active ABAC enforcement status and matched attribute keys."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "curl -s \"http://127.0.0.1:8080/compliance-vault?abac\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" \\\n  -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?abac HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketAbac",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "PUT",
    "uri": "/{Bucket}?abac",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketAbac",
    "summary": "Enables or updates dynamic tag-based Attribute-Based Access Control (ABAC) on the bucket.",
    "description": "When Enabled, S3ReactiveAuthorizationManager verifies at runtime that principal attribute tags match bucket/object tags for every listed TagKey.",
    "authNotes": "Requires s3:PutBucketAbac on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?abac HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 219\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<AbacConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Status>Enabled</Status>\n  <RequiredTagKeys><TagKey>department</TagKey></RequiredTagKeys>\n</AbacConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "abac",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?abac bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "Status",
        "Enabled | Disabled",
        "Yes",
        "Toggles runtime ABAC enforcement."
      ],
      [
        "RequiredTagKeys.TagKey",
        "List<string>",
        "No",
        "Tag keys that must match between caller principal and target resource."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Invalid ABAC XML payload."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/compliance-vault?abac\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" \\\n  -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -d '<AbacConfiguration><Status>Enabled</Status><RequiredTagKeys><TagKey>department</TagKey></RequiredTagKeys></AbacConfiguration>'",
    "httpExample": "PUT /{Bucket}?abac HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketCors",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "GET",
    "uri": "/{Bucket}?cors",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketCORS",
    "summary": "Returns the ordered CORSConfiguration rules for browser cross-origin requests.",
    "description": "Returns stored CORSRule entries (AllowedOrigin, AllowedMethod, AllowedHeader, ExposeHeader, MaxAgeSeconds) or 404 NoSuchCORSConfiguration when unset.",
    "authNotes": "Requires s3:GetBucketCORS on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?cors HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "cors",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?cors bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<CORSConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <CORSRule>\n    <AllowedOrigin>https://app.example.com</AllowedOrigin>\n    <AllowedMethod>GET</AllowedMethod>\n    <AllowedMethod>PUT</AllowedMethod>\n    <AllowedHeader>*</AllowedHeader>\n    <ExposeHeader>ETag</ExposeHeader>\n    <MaxAgeSeconds>3600</MaxAgeSeconds>\n  </CORSRule>\n</CORSConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "CORSRule",
        "XML List",
        "Rule",
        "Ordered CORS evaluation rules."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchCORSConfiguration",
        "404 Not Found",
        "Bucket has no CORS rules configured."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-bucket-cors --bucket web-assets",
    "httpExample": "GET /{Bucket}?cors HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketCors",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "PUT",
    "uri": "/{Bucket}?cors",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketCORS",
    "summary": "Validates and installs ordered browser CORS rules on the bucket.",
    "description": "Validates allowed HTTP methods (GET, PUT, POST, DELETE, HEAD — rejecting unsupported verbs fail-closed while preserving prior configuration), single-wildcard subdomain/header rules, Vary header merging, and credential header boundaries (ADR 0128).",
    "authNotes": "Requires s3:PutBucketCORS on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?cors HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 404\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<CORSConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <CORSRule>\n    <AllowedOrigin>https://*.example.com</AllowedOrigin>\n    <AllowedMethod>GET</AllowedMethod>\n    <AllowedMethod>PUT</AllowedMethod>\n    <AllowedHeader>*</AllowedHeader>\n    <ExposeHeader>ETag</ExposeHeader>\n    <MaxAgeSeconds>3600</MaxAgeSeconds>\n  </CORSRule>\n</CORSConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "cors",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?cors bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "CORSRule.AllowedOrigin",
        "List<string>",
        "Yes",
        "Exact origin, '*', or single-wildcard subdomain (e.g. https://*.example.com)."
      ],
      [
        "CORSRule.AllowedMethod",
        "GET | PUT | POST | DELETE | HEAD",
        "Yes",
        "Permitted cross-origin HTTP methods."
      ],
      [
        "CORSRule.AllowedHeader / ExposeHeader / MaxAgeSeconds",
        "string / int",
        "No",
        "Allowed request headers, exposed response headers, and preflight cache TTL."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML / InvalidRequest",
        "400 Bad Request",
        "Unsupported AllowedMethod (e.g. PATCH/TRACE) or >100 rules."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-bucket-cors \\\n  --bucket web-assets --cors-configuration file://cors.json",
    "httpExample": "PUT /{Bucket}?cors HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketCors",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-security",
    "groupTitle": "11.5 S3 — Bucket ACLs, IAM Policy, Ownership, PublicAccessBlock, CORS & ABAC",
    "method": "DELETE",
    "uri": "/{Bucket}?cors",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketCORS",
    "summary": "Removes all CORS rules from the bucket.",
    "description": "Clears CORSConfiguration so subsequent browser preflight OPTIONS requests receive 403 AccessForbidden while normal S3 reads remain unaffected.",
    "authNotes": "Requires s3:PutBucketCORS on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?cors HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "cors",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?cors bucket configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api delete-bucket-cors --bucket web-assets",
    "httpExample": "DELETE /{Bucket}?cors HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetBucketVersioning",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "GET",
    "uri": "/{Bucket}?versioning",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketVersioning",
    "summary": "Returns the versioning state (Unversioned empty XML, Enabled, or Suspended) of a bucket.",
    "description": "Reads VersioningConfiguration from BucketConfig. Unversioned buckets return an empty <VersioningConfiguration/> element per AWS S3 specification.",
    "authNotes": "Requires s3:GetBucketVersioning on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?versioning HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "versioning",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?versioning subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<VersioningConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Status>Enabled</Status>\n</VersioningConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Status",
        "XML Body",
        "Enabled | Suspended (or omitted if never enabled)",
        "Current bucket versioning state."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-bucket-versioning --bucket compliance-vault",
    "httpExample": "GET /{Bucket}?versioning HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketVersioning",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "PUT",
    "uri": "/{Bucket}?versioning",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketVersioning",
    "summary": "Enables or suspends multi-versioning on a bucket.",
    "description": "Transitions the bucket to Enabled (assigning unique immutable versionIds on every PutObject/CopyObject/CompleteMultipartUpload) or Suspended. Fails closed with 409 InvalidBucketState if attempting to suspend versioning on a WORM Object-Lock-enabled bucket.",
    "authNotes": "Requires s3:PutBucketVersioning on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?versioning HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 166\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<VersioningConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Status>Enabled</Status>\n</VersioningConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "versioning",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?versioning subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "VersioningConfiguration.Status",
        "Enabled | Suspended",
        "Yes",
        "Desired versioning state."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "InvalidBucketState",
        "409 Conflict",
        "Cannot suspend versioning when WORM Object Lock is enabled on the bucket."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Status is not Enabled or Suspended."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-bucket-versioning \\\n  --bucket team-files --versioning-configuration Status=Enabled",
    "httpExample": "PUT /{Bucket}?versioning HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetObjectLockConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "GET",
    "uri": "/{Bucket}?object-lock",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketObjectLockConfiguration",
    "summary": "Returns the bucket-level WORM Object Lock enablement status and DefaultRetention rule.",
    "description": "Returns <ObjectLockConfiguration> or 404 ObjectLockConfigurationNotFoundError when Object Lock was never configured on the bucket.",
    "authNotes": "Requires s3:GetBucketObjectLockConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?object-lock HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "object-lock",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?object-lock subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ObjectLockConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <ObjectLockEnabled>Enabled</ObjectLockEnabled>\n  <Rule>\n    <DefaultRetention>\n      <Mode>COMPLIANCE</Mode>\n      <Days>365</Days>\n    </DefaultRetention>\n  </Rule>\n</ObjectLockConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "ObjectLockEnabled",
        "XML Body",
        "Enabled",
        "Confirms WORM Object Lock is active."
      ],
      [
        "Rule.DefaultRetention",
        "XML Body",
        "Mode + Days|Years",
        "Automatic retention applied to newly written versions lacking explicit retention headers."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "ObjectLockConfigurationNotFoundError",
        "404 Not Found",
        "Object Lock is not enabled on this bucket."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-object-lock-configuration \\\n  --bucket compliance-vault",
    "httpExample": "GET /{Bucket}?object-lock HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutObjectLockConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "PUT",
    "uri": "/{Bucket}?object-lock",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketObjectLockConfiguration",
    "summary": "Enables WORM Object Lock and configures optional DefaultRetention (GOVERNANCE or COMPLIANCE, Days or Years) on a bucket.",
    "description": "Automatically ensures Versioning is Enabled and persists DefaultRetention applied to every subsequent object commit across S3, WebDAV, SMB, Time Machine, and Drive.",
    "authNotes": "Requires s3:PutBucketObjectLockConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?object-lock HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 306\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ObjectLockConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <ObjectLockEnabled>Enabled</ObjectLockEnabled>\n  <Rule>\n    <DefaultRetention>\n      <Mode>GOVERNANCE</Mode>\n      <Days>90</Days>\n    </DefaultRetention>\n  </Rule>\n</ObjectLockConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "object-lock",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?object-lock subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "ObjectLockEnabled",
        "'Enabled'",
        "Yes",
        "Must be Enabled."
      ],
      [
        "DefaultRetention.Mode",
        "GOVERNANCE | COMPLIANCE",
        "Conditional",
        "Default WORM retention mode."
      ],
      [
        "DefaultRetention.Days / Years",
        "positive integer",
        "Conditional",
        "Mutually exclusive default retention window."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML / InvalidArgument",
        "400 Bad Request",
        "Both Days and Years specified, non-positive retention period, or invalid Mode."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-object-lock-configuration \\\n  --bucket compliance-vault \\\n  --object-lock-configuration '{\"ObjectLockEnabled\":\"Enabled\",\"Rule\":{\"DefaultRetention\":{\"Mode\":\"GOVERNANCE\",\"Days\":90}}}'",
    "httpExample": "PUT /{Bucket}?object-lock HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketEncryption",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "GET",
    "uri": "/{Bucket}?encryption",
    "status": "implemented-and-validated",
    "iam": "s3:GetEncryptionConfiguration",
    "summary": "Returns the default ServerSideEncryptionConfiguration (AES256 or aws:kms) of a bucket.",
    "description": "Returns the stored default SSE rule or 404 ServerSideEncryptionConfigurationNotFoundError if default encryption is not configured.",
    "authNotes": "Requires s3:GetEncryptionConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?encryption HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "encryption",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?encryption subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ServerSideEncryptionConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Rule>\n    <ApplyServerSideEncryptionByDefault>\n      <SSEAlgorithm>AES256</SSEAlgorithm>\n    </ApplyServerSideEncryptionByDefault>\n    <BucketKeyEnabled>true</BucketKeyEnabled>\n  </Rule>\n</ServerSideEncryptionConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "SSEAlgorithm / KMSMasterKeyID",
        "XML Body",
        "AES256 | aws:kms",
        "Default encryption algorithm and optional Vault Transit KMS key ID."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "ServerSideEncryptionConfigurationNotFoundError",
        "404 Not Found",
        "No default encryption configuration is set on the bucket."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-bucket-encryption --bucket compliance-vault",
    "httpExample": "GET /{Bucket}?encryption HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketEncryption",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "PUT",
    "uri": "/{Bucket}?encryption",
    "status": "implemented-and-validated",
    "iam": "s3:PutEncryptionConfiguration",
    "summary": "Configures automatic default at-rest encryption (SSE-S3 AES256 or SSE-KMS aws:kms) for all objects written to the bucket.",
    "description": "Every subsequent PutObject or CreateMultipartUpload without explicit SSE headers is automatically encrypted using 64 KiB streaming AES-256-GCM frames.",
    "authNotes": "Requires s3:PutEncryptionConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?encryption HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 303\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ServerSideEncryptionConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Rule>\n    <ApplyServerSideEncryptionByDefault>\n      <SSEAlgorithm>AES256</SSEAlgorithm>\n    </ApplyServerSideEncryptionByDefault>\n  </Rule>\n</ServerSideEncryptionConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "encryption",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?encryption subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "SSEAlgorithm",
        "AES256 | aws:kms",
        "Yes",
        "Default encryption mode."
      ],
      [
        "KMSMasterKeyID",
        "string",
        "Optional",
        "Vault Transit key identifier when SSEAlgorithm=aws:kms."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Invalid SSEAlgorithm or malformed XML."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-bucket-encryption \\\n  --bucket compliance-vault \\\n  --server-side-encryption-configuration '{\"Rules\":[{\"ApplyServerSideEncryptionByDefault\":{\"SSEAlgorithm\":\"AES256\"}}]}'",
    "httpExample": "PUT /{Bucket}?encryption HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketEncryption",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "DELETE",
    "uri": "/{Bucket}?encryption",
    "status": "implemented-and-validated",
    "iam": "s3:PutEncryptionConfiguration",
    "summary": "Removes default bucket encryption (previously encrypted objects remain encrypted and readable).",
    "description": "Clears the default encryption rule in BucketConfig without modifying historical encrypted manifests.",
    "authNotes": "Requires s3:PutEncryptionConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?encryption HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "encryption",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?encryption subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api delete-bucket-encryption --bucket team-files",
    "httpExample": "DELETE /{Bucket}?encryption HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetBucketLifecycleConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "GET",
    "uri": "/{Bucket}?lifecycle",
    "status": "implemented-and-validated",
    "iam": "s3:GetLifecycleConfiguration",
    "summary": "Returns the active LifecycleConfiguration rules (Expiration, NoncurrentVersionExpiration, AbortIncompleteMultipartUpload, Transition).",
    "description": "Returns stored lifecycle rules or 404 NoSuchLifecycleConfiguration if no rules exist.",
    "authNotes": "Requires s3:GetLifecycleConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?lifecycle HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "lifecycle",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?lifecycle subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<LifecycleConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Rule>\n    <ID>expire-logs-30d</ID>\n    <Filter><Prefix>logs/</Prefix></Filter>\n    <Status>Enabled</Status>\n    <Expiration><Days>30</Days></Expiration>\n    <NoncurrentVersionExpiration><NoncurrentDays>7</NoncurrentDays></NoncurrentVersionExpiration>\n    <AbortIncompleteMultipartUpload>\n      <DaysAfterInitiation>1</DaysAfterInitiation>\n    </AbortIncompleteMultipartUpload>\n  </Rule>\n</LifecycleConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Rule",
        "XML List",
        "LifecycleRule",
        "ID, Filter (Prefix/Tag/And), Status, Expiration, NoncurrentVersionExpiration, Transition, AbortIncompleteMultipartUpload."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchLifecycleConfiguration",
        "404 Not Found",
        "No lifecycle configuration is attached to the bucket."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-bucket-lifecycle-configuration \\\n  --bucket team-files",
    "httpExample": "GET /{Bucket}?lifecycle HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketLifecycleConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "PUT",
    "uri": "/{Bucket}?lifecycle",
    "status": "implemented-and-validated",
    "iam": "s3:PutLifecycleConfiguration",
    "summary": "Installs lifecycle rules executed on the request-isolated maintenance calendar (current/noncurrent expiration, delete-marker cleanup, multipart abort, and ILM cold tiering to GLACIER).",
    "description": "Evaluates Prefix/Tag filters, Days/Date current-version expiration, NoncurrentDays + NewerNoncurrentVersions retention, ExpiredObjectDeleteMarker cleanup, AbortIncompleteMultipartUpload, and <Transition><StorageClass>GLACIER|DEEP_ARCHIVE</StorageClass> offloading bulk bytes to verified PQC-sealed cold stubs.",
    "authNotes": "Requires s3:PutLifecycleConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?lifecycle HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 446\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<LifecycleConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Rule>\n    <ID>tier-to-glacier-90d</ID>\n    <Filter><Prefix>archives/</Prefix></Filter>\n    <Status>Enabled</Status>\n    <Transition><Days>90</Days><StorageClass>GLACIER</StorageClass></Transition>\n    <NoncurrentVersionExpiration><NoncurrentDays>30</NoncurrentDays></NoncurrentVersionExpiration>\n  </Rule>\n</LifecycleConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "lifecycle",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?lifecycle subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "Rule.ID / Rule.Status",
        "string / Enabled|Disabled",
        "Yes",
        "Rule identifier and activation status."
      ],
      [
        "Rule.Filter",
        "Prefix | Tag | And",
        "Yes",
        "Key prefix and/or tag scope."
      ],
      [
        "Rule.Expiration / NoncurrentVersionExpiration",
        "Days | Date | ExpiredObjectDeleteMarker",
        "No",
        "Automatic expiration schedules (respecting WORM locks)."
      ],
      [
        "Rule.Transition",
        "Days|Date + StorageClass (GLACIER|DEEP_ARCHIVE)",
        "No",
        "ILM cold-tiering offload schedule."
      ],
      [
        "Rule.AbortIncompleteMultipartUpload",
        "DaysAfterInitiation",
        "No",
        "Aborts stale multipart uploads."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML / InvalidArgument",
        "400 Bad Request",
        "Conflicting Expiration fields or invalid XML."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-bucket-lifecycle-configuration \\\n  --bucket team-files --lifecycle-configuration file://lifecycle.json",
    "httpExample": "PUT /{Bucket}?lifecycle HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketLifecycle",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "GET",
    "uri": "/{Bucket}?lifecycle",
    "status": "implemented-and-validated",
    "iam": "s3:GetLifecycleConfiguration",
    "summary": "Legacy S3 v1 alias for GetBucketLifecycleConfiguration reading the shared durable lifecycle rule model.",
    "description": "Returns the configured LifecycleConfiguration XML compatible with legacy S3 v1 SDK clients.",
    "authNotes": "Requires s3:GetLifecycleConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?lifecycle HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "lifecycle",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?lifecycle subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<LifecycleConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Rule>\n    <ID>r1</ID>\n    <Prefix>tmp/</Prefix>\n    <Status>Enabled</Status>\n    <Expiration>\n      <Days>7</Days>\n    </Expiration>\n  </Rule>\n</LifecycleConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Rule",
        "XML List",
        "Legacy LifecycleRule",
        "Rule entries including top-level Prefix compatibility."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchLifecycleConfiguration",
        "404 Not Found",
        "No lifecycle rules configured."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-bucket-lifecycle --bucket team-files",
    "httpExample": "GET /{Bucket}?lifecycle HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketLifecycle",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "PUT",
    "uri": "/{Bucket}?lifecycle",
    "status": "implemented-and-validated",
    "iam": "s3:PutLifecycleConfiguration",
    "summary": "Legacy S3 v1 alias for PutBucketLifecycleConfiguration accepting top-level <Prefix> lifecycle rules.",
    "description": "Stores rules into the unified lifecycle model readable through both GetBucketLifecycle and GetBucketLifecycleConfiguration.",
    "authNotes": "Requires s3:PutLifecycleConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?lifecycle HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 244\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<LifecycleConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Rule>\n    <ID>r1</ID>\n    <Prefix>tmp/</Prefix>\n    <Status>Enabled</Status>\n    <Expiration>\n      <Days>7</Days>\n    </Expiration>\n  </Rule>\n</LifecycleConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "lifecycle",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?lifecycle subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "Rule",
        "LifecycleRule",
        "Yes",
        "Legacy or v2 lifecycle rule definition."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Invalid XML."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-bucket-lifecycle \\\n  --bucket team-files --lifecycle-configuration file://lifecycle-v1.json",
    "httpExample": "PUT /{Bucket}?lifecycle HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketLifecycle",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "DELETE",
    "uri": "/{Bucket}?lifecycle",
    "status": "implemented-and-validated",
    "iam": "s3:PutLifecycleConfiguration",
    "summary": "Removes all lifecycle expiration and cold-tiering rules from the bucket.",
    "description": "Clears stored lifecycle configuration so subsequent GetBucketLifecycleConfiguration returns 404 NoSuchLifecycleConfiguration.",
    "authNotes": "Requires s3:PutLifecycleConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?lifecycle HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "lifecycle",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?lifecycle subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api delete-bucket-lifecycle --bucket team-files",
    "httpExample": "DELETE /{Bucket}?lifecycle HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetBucketReplication",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "GET",
    "uri": "/{Bucket}?replication",
    "status": "implemented-and-validated",
    "iam": "s3:GetReplicationConfiguration",
    "summary": "Returns the local or multi-site WAN S3-to-S3 ReplicationConfiguration attached to a versioned bucket.",
    "description": "Returns the stored ReplicationConfiguration XML or 404 ReplicationConfigurationNotFoundError.",
    "authNotes": "Requires s3:GetReplicationConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?replication HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "replication",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?replication subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ReplicationConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Role>arn:aws:iam::000000000000:role/s3-replication</Role>\n  <Rule>\n    <ID>wan-dr-eu</ID>\n    <Status>Enabled</Status>\n    <Priority>1</Priority>\n    <Filter><Prefix></Prefix></Filter>\n    <Destination><Bucket>arn:aws:s3:::dr-vault</Bucket></Destination>\n  </Rule>\n</ReplicationConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Rule.Destination",
        "XML Body",
        "Bucket ARN (+ optional remote Endpoint)",
        "Target local or remote WAN S3 bucket."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "ReplicationConfigurationNotFoundError",
        "404 Not Found",
        "No replication configuration exists on this bucket."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api get-bucket-replication --bucket compliance-vault",
    "httpExample": "GET /{Bucket}?replication HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketReplication",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "PUT",
    "uri": "/{Bucket}?replication",
    "status": "implemented-and-validated",
    "iam": "s3:PutReplicationConfiguration",
    "summary": "Configures local or crash-safe WAL-backed asynchronous multi-site WAN replication (Active-Passive or loop-free Active-Active).",
    "description": "Requires Versioning=Enabled on source and destination buckets. Queues mutations in DurableWanReplicationEngine with exponential backoff, post-blackout catch-up, quantum-safe X25519MLKEM768 transport, and x-amz-replication-status tracking (PENDING -> COMPLETED / REPLICA).",
    "authNotes": "Requires s3:PutReplicationConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?replication HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 382\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ReplicationConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Role>arn:aws:iam::000000000000:role/s3-replication</Role>\n  <Rule>\n    <ID>wan-dr-eu</ID>\n    <Status>Enabled</Status>\n    <Filter><Prefix></Prefix></Filter>\n    <Destination><Bucket>arn:aws:s3:::dr-vault</Bucket></Destination>\n  </Rule>\n</ReplicationConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "replication",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?replication subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "Role",
        "IAM Role ARN",
        "Yes",
        "Replication role identifier."
      ],
      [
        "Rule.Destination.Bucket",
        "arn:aws:s3:::{DestBucket}",
        "Yes",
        "Target local or WAN bucket ARN."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "InvalidRequest",
        "400 Bad Request",
        "Bucket Versioning is not Enabled."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Invalid ReplicationConfiguration XML."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api put-bucket-replication \\\n  --bucket compliance-vault --replication-configuration file://replication.json",
    "httpExample": "PUT /{Bucket}?replication HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketReplication",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-protection",
    "groupTitle": "11.6 S3 — Bucket Versioning, Object Lock, Encryption, Lifecycle & Replication",
    "method": "DELETE",
    "uri": "/{Bucket}?replication",
    "status": "implemented-and-validated",
    "iam": "s3:PutReplicationConfiguration",
    "summary": "Stops and removes the ReplicationConfiguration from the bucket.",
    "description": "Clears replication rules while leaving already-replicated destination objects intact.",
    "authNotes": "Requires s3:PutReplicationConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?replication HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "replication",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?replication subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Bucket does not exist."
      ]
    ],
    "cliExample": "aws --endpoint-url http://127.0.0.1:8080 s3api delete-bucket-replication --bucket compliance-vault",
    "httpExample": "DELETE /{Bucket}?replication HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetBucketNotificationConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "GET",
    "uri": "/{Bucket}?notification",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketNotification",
    "summary": "Returns the NotificationConfiguration (webhook endpoints and local event-sink buckets with prefix/suffix filters).",
    "description": "Returns configured TopicConfiguration / QueueConfiguration / Webhook targets; returns empty <NotificationConfiguration/> when unconfigured.",
    "authNotes": "Requires s3:GetBucketNotification on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?notification HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "notification",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?notification subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<NotificationConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <TopicConfiguration>\n    <Id>local-webhook</Id>\n    <Topic>http://127.0.0.1:9009/hooks/s3</Topic>\n    <Event>s3:ObjectCreated:*</Event>\n  </TopicConfiguration>\n</NotificationConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "TopicConfiguration / QueueConfiguration",
        "XML List",
        "Event Rule",
        "Id, target webhook URL or arn:aws:s3:::{SinkBucket}, Event patterns, and S3Key FilterRule list."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?notification\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?notification HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketNotificationConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "PUT",
    "uri": "/{Bucket}?notification",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketNotification",
    "summary": "Configures real-time S3 Event v2.1 JSON notifications to local HTTP(S) webhooks or local event-sink buckets.",
    "description": "Delivers live s3:ObjectCreated:*, s3:ObjectRemoved:*, and s3:ObjectTagging:* JSON payloads matching optional prefix/suffix filters without external cloud dependencies.",
    "authNotes": "Requires s3:PutBucketNotification on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?notification HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 407\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<NotificationConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <TopicConfiguration>\n    <Id>ingest-hook</Id>\n    <Topic>http://127.0.0.1:9009/hooks/s3</Topic>\n    <Event>s3:ObjectCreated:*</Event>\n    <Filter><S3Key><FilterRule><Name>suffix</Name><Value>.parquet</Value></FilterRule></S3Key></Filter>\n  </TopicConfiguration>\n</NotificationConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "notification",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?notification subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "TopicConfiguration.Event",
        "s3:ObjectCreated:* | s3:ObjectRemoved:* | s3:ObjectTagging:*",
        "Yes",
        "Subscribed event pattern."
      ],
      [
        "TopicConfiguration.Topic",
        "http(s)://... | arn:aws:s3:::{SinkBucket}",
        "Yes",
        "Webhook URL or local sink bucket ARN."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Invalid notification XML."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?notification\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?notification HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketNotification",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "GET",
    "uri": "/{Bucket}?notification",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketNotification",
    "summary": "Legacy S3 v1 alias for GetBucketNotificationConfiguration.",
    "description": "Reads the shared durable bucket notification configuration.",
    "authNotes": "Requires s3:GetBucketNotification on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?notification HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "notification",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?notification subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<NotificationConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\"/>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?notification\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?notification HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketNotification",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "PUT",
    "uri": "/{Bucket}?notification",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketNotification",
    "summary": "Legacy S3 v1 alias for PutBucketNotificationConfiguration.",
    "description": "Updates the shared durable bucket notification configuration.",
    "authNotes": "Requires s3:PutBucketNotification on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?notification HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 115\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<NotificationConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\"/>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "notification",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?notification subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?notification\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?notification HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketWebsite",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "GET",
    "uri": "/{Bucket}?website",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketWebsite",
    "summary": "Returns the Static Website Hosting configuration (IndexDocument, ErrorDocument, RedirectAllRequestsTo, RoutingRules).",
    "description": "Returns stored WebsiteConfiguration or 404 NoSuchWebsiteConfiguration when unset (ADR 0127).",
    "authNotes": "Requires s3:GetBucketWebsite on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?website HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "website",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?website subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<WebsiteConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <IndexDocument><Suffix>index.html</Suffix></IndexDocument>\n  <ErrorDocument><Key>404.html</Key></ErrorDocument>\n</WebsiteConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "IndexDocument.Suffix / ErrorDocument.Key",
        "XML Body",
        "string",
        "Default directory index file and custom 404 HTML object key."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchWebsiteConfiguration",
        "404 Not Found",
        "Static website hosting is not enabled on this bucket."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?website\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?website HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketWebsite",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "PUT",
    "uri": "/{Bucket}?website",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketWebsite",
    "summary": "Enables S3 Static Website Hosting on /_website/{Bucket}/* and virtual-hosted website endpoints.",
    "description": "Serves stored HTML assets, automatic subdirectory index resolution, custom 404 ErrorDocument payloads, object-level x-amz-website-redirect-location redirects, and bucket-wide RedirectAllRequestsTo.",
    "authNotes": "Requires s3:PutBucketWebsite on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?website HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 247\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<WebsiteConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <IndexDocument><Suffix>index.html</Suffix></IndexDocument>\n  <ErrorDocument><Key>404.html</Key></ErrorDocument>\n</WebsiteConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "website",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?website subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "IndexDocument.Suffix",
        "string",
        "Conditional",
        "Required unless RedirectAllRequestsTo is set."
      ],
      [
        "ErrorDocument.Key",
        "string",
        "No",
        "Custom error document object key."
      ],
      [
        "RedirectAllRequestsTo",
        "HostName + Protocol",
        "Conditional",
        "Redirects all website requests to another host."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Both IndexDocument and RedirectAllRequestsTo specified, or Suffix contains '/'."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?website\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?website HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketWebsite",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "DELETE",
    "uri": "/{Bucket}?website",
    "status": "implemented-and-validated",
    "iam": "s3:DeleteBucketWebsite",
    "summary": "Disables Static Website Hosting and removes WebsiteConfiguration from the bucket.",
    "description": "Clears website hosting metadata while preserving stored HTML objects.",
    "authNotes": "Requires s3:DeleteBucketWebsite on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?website HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "website",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?website subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/team-files?website\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /{Bucket}?website HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetBucketLogging",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "GET",
    "uri": "/{Bucket}?logging",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketLogging",
    "summary": "Returns the Server Access Logging configuration (<BucketLoggingStatus>) for the bucket.",
    "description": "Returns LoggingEnabled (TargetBucket, TargetPrefix) or empty <BucketLoggingStatus/> when disabled.",
    "authNotes": "Requires s3:GetBucketLogging on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?logging HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "logging",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?logging subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<BucketLoggingStatus xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <LoggingEnabled>\n    <TargetBucket>access-logs</TargetBucket>\n    <TargetPrefix>prod/</TargetPrefix>\n  </LoggingEnabled>\n</BucketLoggingStatus>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "LoggingEnabled",
        "XML Body",
        "TargetBucket + TargetPrefix",
        "Destination bucket and prefix receiving server access log objects."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?logging\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?logging HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketLogging",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "PUT",
    "uri": "/{Bucket}?logging",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketLogging",
    "summary": "Enables or disables real S3 Server Access Log delivery into a local TargetBucket.",
    "description": "Writes authentic S3 access-log records under TargetBucket/TargetPrefix for bucket operations; an empty <BucketLoggingStatus/> disables delivery.",
    "authNotes": "Requires s3:PutBucketLogging on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?logging HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 241\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<BucketLoggingStatus xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <LoggingEnabled>\n    <TargetBucket>access-logs</TargetBucket>\n    <TargetPrefix>prod/</TargetPrefix>\n  </LoggingEnabled>\n</BucketLoggingStatus>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "logging",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?logging subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "LoggingEnabled.TargetBucket",
        "string",
        "Conditional",
        "Existing local bucket to receive access logs."
      ],
      [
        "LoggingEnabled.TargetPrefix",
        "string",
        "No",
        "Key prefix prepended to delivered log files."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "InvalidTargetBucketForLogging",
        "400 Bad Request",
        "TargetBucket does not exist."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?logging\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?logging HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketRequestPayment",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "GET",
    "uri": "/{Bucket}?requestPayment",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketRequestPayment",
    "summary": "Returns the Requester Pays configuration (<Payer>BucketOwner|Requester</Payer>).",
    "description": "Reads RequestPaymentConfiguration from BucketConfig.",
    "authNotes": "Requires s3:GetBucketRequestPayment on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?requestPayment HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "requestPayment",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?requestPayment subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<RequestPaymentConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Payer>BucketOwner</Payer>\n</RequestPaymentConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Payer",
        "XML Body",
        "BucketOwner | Requester",
        "Active request-payer mode."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?requestPayment\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?requestPayment HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketRequestPayment",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "PUT",
    "uri": "/{Bucket}?requestPayment",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketRequestPayment",
    "summary": "Configures Requester Pays enforcement (requiring x-amz-request-payer: requester from non-owner callers when Payer=Requester).",
    "description": "When Payer=Requester, non-owner data-plane requests omitting x-amz-request-payer: requester fail closed with 403 AccessDenied.",
    "authNotes": "Requires s3:PutBucketRequestPayment on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?requestPayment HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 174\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<RequestPaymentConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Payer>Requester</Payer>\n</RequestPaymentConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "requestPayment",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?requestPayment subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "Payer",
        "BucketOwner | Requester",
        "Yes",
        "Sets whether non-owner callers must acknowledge requester-pays access."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Payer is not BucketOwner or Requester."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?requestPayment\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?requestPayment HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketTagging",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "GET",
    "uri": "/{Bucket}?tagging",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketTagging",
    "summary": "Returns the TagSet associated with a bucket.",
    "description": "Returns stored bucket tags (used for cost attribution and ABAC evaluation) or 404 NoSuchTagSet if untagged.",
    "authNotes": "Requires s3:GetBucketTagging on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?tagging HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "tagging",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?tagging subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<Tagging xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <TagSet><Tag><Key>cost-center</Key><Value>cc-42</Value></Tag></TagSet>\n</Tagging>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "TagSet.Tag",
        "XML List",
        "Key + Value",
        "Up to 50 bucket tags."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchTagSet",
        "404 Not Found",
        "Bucket currently has no tags configured."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?tagging\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?tagging HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketTagging",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "PUT",
    "uri": "/{Bucket}?tagging",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketTagging",
    "summary": "Replaces the entire TagSet on a bucket (up to 50 validated UTF-8 tags).",
    "description": "Enforces S3 bucket-tag limits (<= 50 unique keys, Key <= 128 chars, Value <= 256 chars) atomically, preserving previous committed tags on validation failure.",
    "authNotes": "Requires s3:PutBucketTagging on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?tagging HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 180\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<Tagging xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <TagSet><Tag><Key>cost-center</Key><Value>cc-42</Value></Tag></TagSet>\n</Tagging>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "tagging",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?tagging subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "Tagging.TagSet.Tag",
        "List<Tag>",
        "Yes",
        "1..50 unique Key/Value tag pairs."
      ]
    ],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "InvalidTag / MalformedXML",
        "400 Bad Request",
        "Duplicate tag keys, >50 tags, or length limit exceeded."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?tagging\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?tagging HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "DeleteBucketTagging",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "DELETE",
    "uri": "/{Bucket}?tagging",
    "status": "implemented-and-validated",
    "iam": "s3:PutBucketTagging",
    "summary": "Removes the TagSet from a bucket.",
    "description": "Clears all bucket tags so subsequent GetBucketTagging returns 404 NoSuchTagSet.",
    "authNotes": "Requires s3:PutBucketTagging on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?tagging HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "tagging",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?tagging subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/team-files?tagging\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /{Bucket}?tagging HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetBucketInventoryConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "GET",
    "uri": "/{Bucket}?inventory&id={InventoryId}",
    "status": "implemented-and-validated",
    "iam": "s3:GetInventoryConfiguration",
    "summary": "Returns a specific Bucket Inventory configuration by id.",
    "description": "Reads the named InventoryConfiguration from durable BucketConfig.",
    "authNotes": "Requires s3:GetInventoryConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?inventory&id={InventoryId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "inventory",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?inventory&id={InventoryId} subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Configuration identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<InventoryConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Id>daily-csv</Id>\n  <IsEnabled>true</IsEnabled>\n  <Destination>\n    <S3BucketDestination>\n      <Bucket>arn:aws:s3:::inventory-reports</Bucket>\n      <Format>CSV</Format>\n    </S3BucketDestination>\n  </Destination>\n  <Schedule><Frequency>Daily</Frequency></Schedule>\n  <IncludedObjectVersions>All</IncludedObjectVersions>\n</InventoryConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "InventoryConfiguration",
        "XML Root",
        "Config",
        "Id, IsEnabled, S3BucketDestination (CSV|JSON), Schedule, OptionalFields."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested inventory id does not exist."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?inventory&id=daily-csv\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?inventory&id={InventoryId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketInventoryConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "PUT",
    "uri": "/{Bucket}?inventory&id={InventoryId}",
    "status": "implemented-and-validated",
    "iam": "s3:PutInventoryConfiguration",
    "summary": "Configures local CSV or JSON Bucket Inventory report generation (complete with MD5-verified manifest.json and manifest.checksum).",
    "description": "Materializes scheduled or on-commit CSV/JSON inventory files plus manifest.json and manifest.checksum into the target local report bucket.",
    "authNotes": "Requires s3:PutInventoryConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?inventory&id={InventoryId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 435\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<InventoryConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Id>daily-csv</Id>\n  <IsEnabled>true</IsEnabled>\n  <Destination>\n    <S3BucketDestination>\n      <Bucket>arn:aws:s3:::inventory-reports</Bucket>\n      <Format>CSV</Format>\n    </S3BucketDestination>\n  </Destination>\n  <Schedule><Frequency>Daily</Frequency></Schedule>\n  <IncludedObjectVersions>All</IncludedObjectVersions>\n</InventoryConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "inventory",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?inventory&id={InventoryId} subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Configuration identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "Id",
        "string",
        "Yes",
        "Matches the ?id= query parameter."
      ],
      [
        "Destination.S3BucketDestination",
        "Bucket ARN + Format (CSV|JSON)",
        "Yes",
        "Target report bucket and output format."
      ],
      [
        "IncludedObjectVersions",
        "All | Current",
        "Yes",
        "Whether historical noncurrent versions are included."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Invalid inventory XML."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?inventory&id=daily-csv\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?inventory&id={InventoryId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "ListBucketInventoryConfigurations",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "GET",
    "uri": "/{Bucket}?inventory",
    "status": "implemented-and-validated",
    "iam": "s3:GetInventoryConfiguration",
    "summary": "Lists all Bucket Inventory configurations attached to the bucket.",
    "description": "Returns <ListInventoryConfigurationsResult> containing every configured InventoryConfiguration.",
    "authNotes": "Requires s3:GetInventoryConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?inventory HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "inventory",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?inventory subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListInventoryConfigurationsResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <IsTruncated>false</IsTruncated>\n</ListInventoryConfigurationsResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "InventoryConfiguration",
        "XML List",
        "Config",
        "All inventory configurations on the bucket."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?inventory\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?inventory HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketInventoryConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "DELETE",
    "uri": "/{Bucket}?inventory&id={InventoryId}",
    "status": "implemented-and-validated",
    "iam": "s3:PutInventoryConfiguration",
    "summary": "Deletes a specific Bucket Inventory configuration by id.",
    "description": "Removes the named inventory configuration from BucketConfig.",
    "authNotes": "Requires s3:PutInventoryConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?inventory&id={InventoryId} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "inventory",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?inventory&id={InventoryId} subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Configuration identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Inventory id not found."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/team-files?inventory&id=daily-csv\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /{Bucket}?inventory&id={InventoryId} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "CreateBucketMetadataConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "POST",
    "uri": "/{Bucket}?metadataConfiguration",
    "status": "implemented-and-validated",
    "iam": "s3:CreateBucketMetadataTableConfiguration",
    "summary": "Enables S3 Metadata v2 (live Apache Parquet Iceberg v2 s3_metadata.journal and s3_metadata.inventory tables) for the bucket.",
    "description": "Bridges the general-purpose S3 bucket into the built-in S3 Tables / Apache Iceberg catalog, automatically materializing queryable PAR1 Parquet journal and inventory tables under namespace s3_metadata.",
    "authNotes": "Requires s3:CreateBucketMetadataTableConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "POST /{Bucket}?metadataConfiguration HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 387\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<MetadataConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <JournalTableConfiguration>\n    <RecordExpiration>\n      <Expiration>ENABLED</Expiration>\n      <Days>30</Days>\n    </RecordExpiration>\n  </JournalTableConfiguration>\n  <InventoryTableConfiguration>\n    <ConfigurationState>ENABLED</ConfigurationState>\n  </InventoryTableConfiguration>\n</MetadataConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metadataConfiguration",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metadataConfiguration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "JournalTableConfiguration",
        "Container",
        "No",
        "Configures append-only mutation journal table."
      ],
      [
        "InventoryTableConfiguration",
        "Container",
        "No",
        "Configures live object-state inventory Iceberg table."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Invalid MetadataConfiguration XML."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X POST \"http://127.0.0.1:8080/team-files?metadataConfiguration\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "POST /{Bucket}?metadataConfiguration HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketMetadataConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "GET",
    "uri": "/{Bucket}?metadataConfiguration",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketMetadataTableConfiguration",
    "summary": "Returns the S3 Metadata v2 configuration (journal + inventory Iceberg table bindings) of a bucket.",
    "description": "Returns GetBucketMetadataConfigurationResult containing table ARNs, namespace s3_metadata, and ACTIVE status.",
    "authNotes": "Requires s3:GetBucketMetadataTableConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?metadataConfiguration HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metadataConfiguration",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metadataConfiguration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<GetBucketMetadataConfigurationResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <MetadataConfigurationResult>\n    <DestinationResult>\n      <TableBucketType>aws</TableBucketType>\n      <TableNamespace>s3_metadata</TableNamespace>\n    </DestinationResult>\n  </MetadataConfigurationResult>\n</GetBucketMetadataConfigurationResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "MetadataConfigurationResult",
        "XML Body",
        "Container",
        "Destination Table Bucket ARN, s3_metadata namespace, and table statuses."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MetadataConfigurationNotFoundError",
        "404 Not Found",
        "Metadata tables are not enabled on this bucket."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?metadataConfiguration\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?metadataConfiguration HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketMetadataConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "DELETE",
    "uri": "/{Bucket}?metadataConfiguration",
    "status": "implemented-and-validated",
    "iam": "s3:DeleteBucketMetadataTableConfiguration",
    "summary": "Detaches S3 Metadata v2 configuration from the bucket.",
    "description": "Stops live journal and inventory Iceberg table updates for this bucket.",
    "authNotes": "Requires s3:DeleteBucketMetadataTableConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?metadataConfiguration HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metadataConfiguration",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metadataConfiguration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/team-files?metadataConfiguration\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /{Bucket}?metadataConfiguration HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "CreateBucketMetadataTableConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "POST",
    "uri": "/{Bucket}?metadataTable",
    "status": "implemented-and-validated",
    "iam": "s3:CreateBucketMetadataTableConfiguration",
    "summary": "Binds a bucket's live S3 Metadata Table stream to an explicit S3 Tables Table Bucket ARN and table name.",
    "description": "Creates and populates an Apache Iceberg Format v2 metadata table in the specified local Table Bucket.",
    "authNotes": "Requires s3:CreateBucketMetadataTableConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "POST /{Bucket}?metadataTable HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 339\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<MetadataTableConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <S3TablesDestination>\n    <TableBucketArn>arn:aws:s3tables:us-east-1:000000000000:bucket/analytics-lake</TableBucketArn>\n    <TableName>team_files_journal</TableName>\n  </S3TablesDestination>\n</MetadataTableConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metadataTable",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metadataTable subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "S3TablesDestination.TableBucketArn",
        "TableBucket ARN",
        "Yes",
        "Target local S3 Tables warehouse ARN."
      ],
      [
        "S3TablesDestination.TableName",
        "string",
        "Yes",
        "Iceberg v2 table name created under s3_metadata."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Missing TableBucketArn or TableName."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X POST \"http://127.0.0.1:8080/team-files?metadataTable\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "POST /{Bucket}?metadataTable HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketMetadataTableConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "GET",
    "uri": "/{Bucket}?metadataTable",
    "status": "implemented-and-validated",
    "iam": "s3:GetBucketMetadataTableConfiguration",
    "summary": "Returns the S3TablesDestination and status of the bucket's bound S3 Metadata Table.",
    "description": "Reads the durable MetadataTableConfigurationResult.",
    "authNotes": "Requires s3:GetBucketMetadataTableConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?metadataTable HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metadataTable",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metadataTable subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<GetBucketMetadataTableConfigurationResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <MetadataTableConfigurationResult><Status>ACTIVE</Status></MetadataTableConfigurationResult>\n</GetBucketMetadataTableConfigurationResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "Status",
        "XML Body",
        "ACTIVE",
        "Current materialization state."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "MetadataTableConfigurationNotFoundError",
        "404 Not Found",
        "No MetadataTableConfiguration bound to this bucket."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?metadataTable\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?metadataTable HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketMetadataTableConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "DELETE",
    "uri": "/{Bucket}?metadataTable",
    "status": "implemented-and-validated",
    "iam": "s3:DeleteBucketMetadataTableConfiguration",
    "summary": "Removes the S3 Metadata Table binding from the bucket.",
    "description": "Stops publishing bucket mutations to the bound S3 Tables destination.",
    "authNotes": "Requires s3:DeleteBucketMetadataTableConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?metadataTable HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metadataTable",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metadataTable subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/team-files?metadataTable\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /{Bucket}?metadataTable HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "UpdateBucketMetadataInventoryTableConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "PUT",
    "uri": "/{Bucket}?metadataInventoryTable",
    "status": "implemented-and-validated",
    "iam": "s3:UpdateBucketMetadataInventoryTableConfiguration",
    "summary": "Enables, disables, or updates encryption settings on the bucket's live Iceberg Inventory Metadata Table.",
    "description": "Updates InventoryTableConfiguration state (ENABLED | DISABLED) across restarts.",
    "authNotes": "Requires s3:UpdateBucketMetadataInventoryTableConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?metadataInventoryTable HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 212\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<InventoryTableConfigurationUpdates xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <ConfigurationState>ENABLED</ConfigurationState>\n</InventoryTableConfigurationUpdates>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metadataInventoryTable",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metadataInventoryTable subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "ConfigurationState",
        "ENABLED | DISABLED",
        "Yes",
        "Desired live inventory table state."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?metadataInventoryTable\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?metadataInventoryTable HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "UpdateBucketMetadataJournalTableConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-bucket-ops",
    "groupTitle": "11.7 S3 — Events, Website, Logging, Tagging, Inventory & Metadata Tables",
    "method": "PUT",
    "uri": "/{Bucket}?metadataJournalTable",
    "status": "implemented-and-validated",
    "iam": "s3:UpdateBucketMetadataJournalTableConfiguration",
    "summary": "Updates record-expiration retention days on the bucket's live Iceberg Journal Metadata Table.",
    "description": "Updates RecordExpiration (ENABLED|DISABLED and Days) for s3_metadata journal snapshots.",
    "authNotes": "Requires s3:UpdateBucketMetadataJournalTableConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?metadataJournalTable HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 244\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<JournalTableConfigurationUpdates xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <RecordExpiration><Expiration>ENABLED</Expiration><Days>14</Days></RecordExpiration>\n</JournalTableConfigurationUpdates>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metadataJournalTable",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metadataJournalTable subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "RecordExpiration.Expiration / Days",
        "ENABLED|DISABLED + int",
        "Yes",
        "Journal retention window in days."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?metadataJournalTable\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?metadataJournalTable HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketAccelerateConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "GET",
    "uri": "/{Bucket}?accelerate",
    "status": "config-only",
    "iam": "s3:GetAccelerateConfiguration",
    "summary": "Validates and durably persists AccelerateConfiguration XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID AccelerateConfiguration records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:GetAccelerateConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?accelerate HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "accelerate",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?accelerate configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<AccelerateConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Status>Suspended</Status>\n</AccelerateConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "AccelerateConfiguration",
        "XML Root",
        "Configuration XML",
        "Persisted AccelerateConfiguration document."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?accelerate\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?accelerate HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketAccelerateConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "PUT",
    "uri": "/{Bucket}?accelerate",
    "status": "config-only",
    "iam": "s3:PutAccelerateConfiguration",
    "summary": "Validates and durably persists AccelerateConfiguration XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID AccelerateConfiguration records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:PutAccelerateConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?accelerate HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 162\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<AccelerateConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Status>Enabled</Status>\n</AccelerateConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "accelerate",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?accelerate configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "AccelerateConfiguration",
        "XML Root",
        "Yes",
        "Canonical S3 AccelerateConfiguration XML document."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?accelerate\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?accelerate HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetBucketAnalyticsConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "GET",
    "uri": "/{Bucket}?analytics&id={Id}",
    "status": "config-only",
    "iam": "s3:GetAnalyticsConfiguration",
    "summary": "Validates and durably persists AnalyticsConfiguration XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID AnalyticsConfiguration records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:GetAnalyticsConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?analytics&id={Id} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "analytics",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?analytics configuration subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Multi-configuration document identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<AnalyticsConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Id>a1</Id>\n  <StorageClassAnalysis/>\n</AnalyticsConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "AnalyticsConfiguration",
        "XML Root",
        "Configuration XML",
        "Persisted AnalyticsConfiguration document."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?analytics&id=cfg-1\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?analytics&id={Id} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketAnalyticsConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "PUT",
    "uri": "/{Bucket}?analytics&id={Id}",
    "status": "config-only",
    "iam": "s3:PutAnalyticsConfiguration",
    "summary": "Validates and durably persists AnalyticsConfiguration XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID AnalyticsConfiguration records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:PutAnalyticsConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?analytics&id={Id} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 170\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<AnalyticsConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Id>a1</Id>\n  <StorageClassAnalysis/>\n</AnalyticsConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "analytics",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?analytics configuration subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Multi-configuration document identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "AnalyticsConfiguration",
        "XML Root",
        "Yes",
        "Canonical S3 AnalyticsConfiguration XML document."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?analytics&id=cfg-1\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?analytics&id={Id} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "ListBucketAnalyticsConfigurations",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "GET",
    "uri": "/{Bucket}?analytics",
    "status": "config-only",
    "iam": "s3:GetAnalyticsConfiguration",
    "summary": "Validates and durably persists ListBucketAnalyticsConfigurationResult XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID ListBucketAnalyticsConfigurationResult records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:GetAnalyticsConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?analytics HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "analytics",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?analytics configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListBucketAnalyticsConfigurationResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <IsTruncated>false</IsTruncated>\n</ListBucketAnalyticsConfigurationResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "ListBucketAnalyticsConfigurationResult",
        "XML Root",
        "Configuration XML",
        "Persisted ListBucketAnalyticsConfigurationResult document."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?analytics\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?analytics HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketAnalyticsConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "DELETE",
    "uri": "/{Bucket}?analytics&id={Id}",
    "status": "config-only",
    "iam": "s3:PutAnalyticsConfiguration",
    "summary": "Validates and durably persists AnalyticsConfiguration XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID AnalyticsConfiguration records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:PutAnalyticsConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?analytics&id={Id} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "analytics",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?analytics configuration subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Multi-configuration document identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/team-files?analytics&id=cfg-1\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /{Bucket}?analytics&id={Id} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetBucketMetricsConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "GET",
    "uri": "/{Bucket}?metrics&id={Id}",
    "status": "config-only",
    "iam": "s3:GetMetricsConfiguration",
    "summary": "Validates and durably persists MetricsConfiguration XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID MetricsConfiguration records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:GetMetricsConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?metrics&id={Id} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metrics",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metrics configuration subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Multi-configuration document identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<MetricsConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\"><Id>m1</Id></MetricsConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "MetricsConfiguration",
        "XML Root",
        "Configuration XML",
        "Persisted MetricsConfiguration document."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?metrics&id=cfg-1\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?metrics&id={Id} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketMetricsConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "PUT",
    "uri": "/{Bucket}?metrics&id={Id}",
    "status": "config-only",
    "iam": "s3:PutMetricsConfiguration",
    "summary": "Validates and durably persists MetricsConfiguration XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID MetricsConfiguration records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:PutMetricsConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?metrics&id={Id} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 143\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<MetricsConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\"><Id>m1</Id></MetricsConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metrics",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metrics configuration subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Multi-configuration document identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "MetricsConfiguration",
        "XML Root",
        "Yes",
        "Canonical S3 MetricsConfiguration XML document."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?metrics&id=cfg-1\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?metrics&id={Id} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "ListBucketMetricsConfigurations",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "GET",
    "uri": "/{Bucket}?metrics",
    "status": "config-only",
    "iam": "s3:GetMetricsConfiguration",
    "summary": "Validates and durably persists ListMetricsConfigurationsResult XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID ListMetricsConfigurationsResult records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:GetMetricsConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?metrics HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metrics",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metrics configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListMetricsConfigurationsResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <IsTruncated>false</IsTruncated>\n</ListMetricsConfigurationsResult>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "ListMetricsConfigurationsResult",
        "XML Root",
        "Configuration XML",
        "Persisted ListMetricsConfigurationsResult document."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?metrics\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?metrics HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketMetricsConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "DELETE",
    "uri": "/{Bucket}?metrics&id={Id}",
    "status": "config-only",
    "iam": "s3:PutMetricsConfiguration",
    "summary": "Validates and durably persists MetricsConfiguration XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID MetricsConfiguration records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:PutMetricsConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?metrics&id={Id} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "metrics",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?metrics configuration subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Multi-configuration document identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/team-files?metrics&id=cfg-1\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /{Bucket}?metrics&id={Id} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "GetBucketIntelligentTieringConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "GET",
    "uri": "/{Bucket}?intelligent-tiering&id={Id}",
    "status": "config-only",
    "iam": "s3:GetIntelligentTieringConfiguration",
    "summary": "Validates and durably persists IntelligentTieringConfiguration XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID IntelligentTieringConfiguration records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:GetIntelligentTieringConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?intelligent-tiering&id={Id} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "intelligent-tiering",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?intelligent-tiering configuration subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Multi-configuration document identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<IntelligentTieringConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Id>it1</Id>\n  <Status>Enabled</Status>\n  <Tiering>\n    <Days>90</Days>\n    <AccessTier>ARCHIVE_ACCESS</AccessTier>\n  </Tiering>\n</IntelligentTieringConfiguration>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "IntelligentTieringConfiguration",
        "XML Root",
        "Configuration XML",
        "Persisted IntelligentTieringConfiguration document."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?intelligent-tiering&id=cfg-1\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?intelligent-tiering&id={Id} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutBucketIntelligentTieringConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "PUT",
    "uri": "/{Bucket}?intelligent-tiering&id={Id}",
    "status": "config-only",
    "iam": "s3:PutIntelligentTieringConfiguration",
    "summary": "Validates and durably persists IntelligentTieringConfiguration XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID IntelligentTieringConfiguration records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:PutIntelligentTieringConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "PUT /{Bucket}?intelligent-tiering&id={Id} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>\nContent-Type: application/xml\nContent-Length: 263\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<IntelligentTieringConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <Id>it1</Id>\n  <Status>Enabled</Status>\n  <Tiering>\n    <Days>90</Days>\n    <AccessTier>ARCHIVE_ACCESS</AccessTier>\n  </Tiering>\n</IntelligentTieringConfiguration>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "intelligent-tiering",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?intelligent-tiering configuration subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Multi-configuration document identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [
      [
        "IntelligentTieringConfiguration",
        "XML Root",
        "Yes",
        "Canonical S3 IntelligentTieringConfiguration XML document."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/team-files?intelligent-tiering&id=cfg-1\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "PUT /{Bucket}?intelligent-tiering&id={Id} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "ListBucketIntelligentTieringConfigurations",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "GET",
    "uri": "/{Bucket}?intelligent-tiering",
    "status": "config-only",
    "iam": "s3:GetIntelligentTieringConfiguration",
    "summary": "Validates and durably persists ListBucketIntelligentTieringConfigurationsOutput XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID ListBucketIntelligentTieringConfigurationsOutput records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:GetIntelligentTieringConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "GET /{Bucket}?intelligent-tiering HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "intelligent-tiering",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?intelligent-tiering configuration subresource."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/xml\n\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ListBucketIntelligentTieringConfigurationsOutput xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n  <IsTruncated>false</IsTruncated>\n</ListBucketIntelligentTieringConfigurationsOutput>",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ],
      [
        "ListBucketIntelligentTieringConfigurationsOutput",
        "XML Root",
        "Configuration XML",
        "Persisted ListBucketIntelligentTieringConfigurationsOutput document."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/team-files?intelligent-tiering\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /{Bucket}?intelligent-tiering HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteBucketIntelligentTieringConfiguration",
    "service": "Amazon S3 REST API (:8080)",
    "group": "s3-cloud-compat",
    "groupTitle": "11.8 S3 — AWS Cloud-Compatibility Operations (14 config-only)",
    "method": "DELETE",
    "uri": "/{Bucket}?intelligent-tiering&id={Id}",
    "status": "config-only",
    "iam": "s3:PutIntelligentTieringConfiguration",
    "summary": "Validates and durably persists IntelligentTieringConfiguration XML across server restarts for Terraform/OpenTofu/Pulumi/SDK compatibility (config-only).",
    "description": "Honestly classified as config-only (ADR 0131): validates canonical botocore URI/query parameters and XML payloads and persists multi-ID IntelligentTieringConfiguration records durably across full process restarts so infrastructure-as-code stacks succeed cleanly, without claiming external AWS CloudFront edge acceleration or AWS CloudWatch billing pipelines.",
    "authNotes": "Requires s3:PutIntelligentTieringConfiguration on arn:aws:s3:::{Bucket}.",
    "requestSyntax": "DELETE /{Bucket}?intelligent-tiering&id={Id} HTTP/1.1\nHost: s3.magrathea.local:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3/aws4_request,\n  SignedHeaders=host;x-amz-content-sha256;x-amz-date,\n  Signature=<sig>\nx-amz-date: 20261230T120000Z\nx-amz-content-sha256: <sha256-hex>",
    "requestParams": [
      [
        "Host",
        "Header",
        "string",
        "Yes",
        "Target endpoint host and port (e.g. s3.magrathea.local:8080 or {Bucket}.s3.magrathea.local:8080 for virtual-hosted style)."
      ],
      [
        "Authorization",
        "Header",
        "string",
        "Conditional",
        "AWS Signature Version 4 header (AWS4-HMAC-SHA256 Credential=.../s3/aws4_request, SignedHeaders=..., Signature=...). Omit only for presigned URLs or anonymous public-bucket requests."
      ],
      [
        "x-amz-date",
        "Header",
        "ISO-8601 basic UTC",
        "Conditional",
        "UTC request timestamp (YYYYMMDD'T'HHMMSS'Z') bound to the SigV4 signature (15-minute clock-skew window)."
      ],
      [
        "x-amz-content-sha256",
        "Header",
        "hex SHA-256 | UNSIGNED-PAYLOAD | STREAMING-*",
        "Yes (SigV4)",
        "Hex-encoded SHA-256 digest of the payload, UNSIGNED-PAYLOAD over TLS, or STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER] for chunked streaming."
      ],
      [
        "x-amz-security-token",
        "Header",
        "string",
        "Optional",
        "Temporary STS session token required when authenticating with short-lived ASIA... credentials issued by POST /sts."
      ],
      [
        "Bucket",
        "URI Path",
        "string",
        "Yes",
        "Target bucket name."
      ],
      [
        "intelligent-tiering",
        "Query",
        "subresource flag",
        "Yes",
        "Selects the ?intelligent-tiering configuration subresource."
      ],
      [
        "id",
        "Query",
        "string",
        "Yes",
        "Multi-configuration document identifier."
      ],
      [
        "x-amz-expected-bucket-owner",
        "Header",
        "string (12-digit / principal ID)",
        "Optional",
        "Asserts the expected owner ID of the target bucket. Fails closed with 403 AccessDenied if the bucket owner does not match."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [
      [
        "x-amz-request-id",
        "Header",
        "string",
        "Unique opaque correlation identifier assigned to the request for audit and tracing."
      ],
      [
        "x-amz-id-2",
        "Header",
        "string",
        "Extended diagnostic token paired with x-amz-request-id."
      ],
      [
        "Date",
        "Header",
        "RFC 9110 HTTP-date",
        "UTC server timestamp when the response headers were emitted."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NoSuchBucket",
        "404 Not Found",
        "Target bucket does not exist."
      ],
      [
        "NoSuchConfiguration",
        "404 Not Found",
        "Requested configuration id does not exist on GET/DELETE."
      ],
      [
        "MalformedXML",
        "400 Bad Request",
        "Submitted XML payload is malformed."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/team-files?intelligent-tiering&id=cfg-1\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /{Bucket}?intelligent-tiering&id={Id} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "CreateTableBucket",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "PUT",
    "uri": "/tables",
    "status": "implemented-and-validated",
    "iam": "s3tables:CreateTableBucket",
    "summary": "Creates an isolated S3 Tables warehouse (Table Bucket) and initializes its LSM-backed Iceberg catalog root.",
    "description": "Creates an isolated S3 Tables warehouse (Table Bucket) and initializes its LSM-backed Iceberg catalog root. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:CreateTableBucket.",
    "requestSyntax": "PUT /tables HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...\nContent-Type: application/json\nContent-Length: 30\n\n{\n  \"name\": \"analytics-lake\"\n}",
    "requestParams": [
      [
        "name",
        "JSON Body",
        "string (3..63 chars)",
        "Yes",
        "Lowercase Table Bucket warehouse name."
      ]
    ],
    "requestBody": [
      [
        "name",
        "str",
        "Yes",
        "Field name in JSON request payload."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"arn\": \"arn:aws:s3tables:us-east-1:000000000000:bucket/analytics-lake\",\n  \"name\": \"analytics-lake\",\n  \"createdAt\": \"2026-12-30T12:00:00Z\"\n}",
    "responseElements": [
      [
        "arn",
        "JSON Body",
        "str",
        "Returned arn field."
      ],
      [
        "name",
        "JSON Body",
        "str",
        "Returned name field."
      ],
      [
        "createdAt",
        "JSON Body",
        "str",
        "Returned createdAt field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "ConflictException",
        "409 Conflict",
        "A Table Bucket with this name already exists."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/tables\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"Content-Type: application/json\" -d '{\"name\": \"analytics-lake\"}'",
    "httpExample": "PUT /tables HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "ListTableBuckets",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables?prefix={Prefix}",
    "status": "implemented-and-validated",
    "iam": "s3tables:ListTableBuckets",
    "summary": "Lists all S3 Tables warehouses registered on the server with optional prefix filtering.",
    "description": "Lists all S3 Tables warehouses registered on the server with optional prefix filtering. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:ListTableBuckets.",
    "requestSyntax": "GET /tables?prefix={Prefix} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "prefix",
        "Query",
        "string",
        "Optional",
        "Filters Table Buckets by name prefix."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"tableBuckets\": [\n    {\n      \"arn\": \"arn:aws:s3tables:us-east-1:000000000000:bucket/analytics-lake\",\n      \"name\": \"analytics-lake\"\n    }\n  ]\n}",
    "responseElements": [
      [
        "tableBuckets",
        "JSON Body",
        "list",
        "Returned tableBuckets field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables?prefix={Prefix} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetTableBucket",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTableBucket",
    "summary": "Returns metadata, ARN, creation timestamp, and active maintenance configuration for a Table Bucket.",
    "description": "Returns metadata, ARN, creation timestamp, and active maintenance configuration for a Table Bucket. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:GetTableBucket.",
    "requestSyntax": "GET /tables/{tableBucketARN} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "tableBucketARN",
        "URI Path",
        "TableBucket name or URL-encoded ARN",
        "Yes",
        "Target Table Bucket identifier."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"arn\": \"arn:aws:s3tables:us-east-1:000000000000:bucket/analytics-lake\",\n  \"name\": \"analytics-lake\",\n  \"ownerAccountId\": \"000000000000\"\n}",
    "responseElements": [
      [
        "arn",
        "JSON Body",
        "str",
        "Returned arn field."
      ],
      [
        "name",
        "JSON Body",
        "str",
        "Returned name field."
      ],
      [
        "ownerAccountId",
        "JSON Body",
        "str",
        "Returned ownerAccountId field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NotFoundException",
        "404 Not Found",
        "Table Bucket does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteTableBucket",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "DELETE",
    "uri": "/tables/{tableBucketARN}",
    "status": "implemented-and-validated",
    "iam": "s3tables:DeleteTableBucket",
    "summary": "Deletes an empty Table Bucket warehouse (fails closed with 409 Conflict if any namespaces remain).",
    "description": "Deletes an empty Table Bucket warehouse (fails closed with 409 Conflict if any namespaces remain). Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:DeleteTableBucket.",
    "requestSyntax": "DELETE /tables/{tableBucketARN} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "tableBucketARN",
        "URI Path",
        "string",
        "Yes",
        "Empty Table Bucket to delete."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "ConflictException",
        "409 Conflict",
        "Table Bucket still contains namespaces or tables."
      ],
      [
        "NotFoundException",
        "404 Not Found",
        "Table Bucket not found."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/tables/analytics-lake\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /tables/{tableBucketARN} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "PutTableBucketPolicy",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "PUT",
    "uri": "/tables/{tableBucketARN}/policy",
    "status": "implemented-and-validated",
    "iam": "s3tables:PutTableBucketPolicy",
    "summary": "Attaches a resource-based IAM JSON policy to a Table Bucket.",
    "description": "Attaches a resource-based IAM JSON policy to a Table Bucket. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:PutTableBucketPolicy.",
    "requestSyntax": "PUT /tables/{tableBucketARN}/policy HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...\nContent-Type: application/json\nContent-Length: 71\n\n{\n  \"resourcePolicy\": \"{\\\"Version\\\":\\\"2012-10-17\\\",\\\"Statement\\\":[]}\"\n}",
    "requestParams": [
      [
        "tableBucketARN",
        "URI Path",
        "string",
        "Yes",
        "Target Table Bucket."
      ],
      [
        "resourcePolicy",
        "JSON Body",
        "JSON policy string",
        "Yes",
        "Resource-based access policy."
      ]
    ],
    "requestBody": [
      [
        "resourcePolicy",
        "str",
        "Yes",
        "Field resourcePolicy in JSON request payload."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"tableBucketARN\": \"arn:aws:s3tables:us-east-1:000000000000:bucket/analytics-lake\",\n  \"resourcePolicy\": \"{\\\"Version\\\":\\\"2012-10-17\\\",\\\"Statement\\\":[]}\"\n}",
    "responseElements": [
      [
        "tableBucketARN",
        "JSON Body",
        "str",
        "Returned tableBucketARN field."
      ],
      [
        "resourcePolicy",
        "JSON Body",
        "str",
        "Returned resourcePolicy field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NotFoundException",
        "404 Not Found",
        "Table Bucket not found."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/tables/analytics-lake/policy\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"resourcePolicy\": \"{\\\"Version\\\":\\\"2012-10-17\\\",\\\"Statement\\\":[]}\"\n}'",
    "httpExample": "PUT /tables/{tableBucketARN}/policy HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetTableBucketPolicy",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}/policy",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTableBucketPolicy",
    "summary": "Retrieves the resource-based JSON policy attached to a Table Bucket.",
    "description": "Retrieves the resource-based JSON policy attached to a Table Bucket. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:GetTableBucketPolicy.",
    "requestSyntax": "GET /tables/{tableBucketARN}/policy HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "tableBucketARN",
        "URI Path",
        "string",
        "Yes",
        "Target Table Bucket."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"tableBucketARN\": \"arn:aws:s3tables:us-east-1:000000000000:bucket/analytics-lake\",\n  \"resourcePolicy\": \"{\\\"Version\\\":\\\"2012-10-17\\\",\\\"Statement\\\":[]}\"\n}",
    "responseElements": [
      [
        "tableBucketARN",
        "JSON Body",
        "str",
        "Returned tableBucketARN field."
      ],
      [
        "resourcePolicy",
        "JSON Body",
        "str",
        "Returned resourcePolicy field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NotFoundException",
        "404 Not Found",
        "Table Bucket or policy not found."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake/policy\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN}/policy HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteTableBucketPolicy",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "DELETE",
    "uri": "/tables/{tableBucketARN}/policy",
    "status": "implemented-and-validated",
    "iam": "s3tables:DeleteTableBucketPolicy",
    "summary": "Removes the resource-based policy from a Table Bucket.",
    "description": "Removes the resource-based policy from a Table Bucket. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:DeleteTableBucketPolicy.",
    "requestSyntax": "DELETE /tables/{tableBucketARN}/policy HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "tableBucketARN",
        "URI Path",
        "string",
        "Yes",
        "Target Table Bucket."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NotFoundException",
        "404 Not Found",
        "Table Bucket not found."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/tables/analytics-lake/policy\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /tables/{tableBucketARN}/policy HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "PutTableBucketMaintenanceConfiguration",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "PUT",
    "uri": "/tables/{tableBucketARN}/maintenance",
    "status": "implemented-and-validated",
    "iam": "s3tables:PutTableBucketMaintenanceConfiguration",
    "summary": "Configures warehouse-wide Iceberg snapshot expiration and fenced orphan-file cleanup schedules.",
    "description": "Configures warehouse-wide Iceberg snapshot expiration and fenced orphan-file cleanup schedules. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:PutTableBucketMaintenanceConfiguration.",
    "requestSyntax": "PUT /tables/{tableBucketARN}/maintenance HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...\nContent-Type: application/json\nContent-Length: 159\n\n{\n  \"snapshotExpirationEnabled\": true,\n  \"maxSnapshotAgeHours\": 168,\n  \"minSnapshotsToKeep\": 5,\n  \"orphanFileCleanupEnabled\": true,\n  \"orphanMinAgeHours\": 24\n}",
    "requestParams": [
      [
        "maxSnapshotAgeHours / minSnapshotsToKeep",
        "JSON Body",
        "integer",
        "No",
        "Snapshot retention bounds."
      ],
      [
        "orphanFileCleanupEnabled / orphanMinAgeHours",
        "JSON Body",
        "bool / int",
        "No",
        "Fenced unreferenced Parquet/metadata cleanup grace window."
      ]
    ],
    "requestBody": [
      [
        "snapshotExpirationEnabled",
        "bool",
        "Yes",
        "Field snapshotExpirationEnabled in JSON request payload."
      ],
      [
        "maxSnapshotAgeHours",
        "int",
        "Yes",
        "Field maxSnapshotAgeHours in JSON request payload."
      ],
      [
        "minSnapshotsToKeep",
        "int",
        "Yes",
        "Field minSnapshotsToKeep in JSON request payload."
      ],
      [
        "orphanFileCleanupEnabled",
        "bool",
        "Yes",
        "Field orphanFileCleanupEnabled in JSON request payload."
      ],
      [
        "orphanMinAgeHours",
        "int",
        "Yes",
        "Field orphanMinAgeHours in JSON request payload."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"tableBucketARN\": \"arn:aws:s3tables:us-east-1:000000000000:bucket/analytics-lake\",\n  \"status\": \"UPDATED\"\n}",
    "responseElements": [
      [
        "tableBucketARN",
        "JSON Body",
        "str",
        "Returned tableBucketARN field."
      ],
      [
        "status",
        "JSON Body",
        "str",
        "Returned status field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NotFoundException",
        "404 Not Found",
        "Table Bucket not found."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/tables/analytics-lake/maintenance\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"snapshotExpirationEnabled\": true,\n  \"maxSnapshotAgeHours\": 168,\n  \"minSnapshotsToKeep\": 5,\n  \"orphanFileCleanupEnabled\": true,\n  \"orphanMinAgeHours\": 24\n}'",
    "httpExample": "PUT /tables/{tableBucketARN}/maintenance HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetTableBucketMaintenanceConfiguration",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}/maintenance",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTableBucketMaintenanceConfiguration",
    "summary": "Returns the active snapshot expiration and orphan cleanup configuration of a Table Bucket.",
    "description": "Returns the active snapshot expiration and orphan cleanup configuration of a Table Bucket. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:GetTableBucketMaintenanceConfiguration.",
    "requestSyntax": "GET /tables/{tableBucketARN}/maintenance HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "tableBucketARN",
        "URI Path",
        "string",
        "Yes",
        "Target Table Bucket."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"tableBucketARN\": \"arn:aws:s3tables:us-east-1:000000000000:bucket/analytics-lake\",\n  \"configuration\": {\n    \"snapshotExpirationEnabled\": true,\n    \"maxSnapshotAgeHours\": 168,\n    \"minSnapshotsToKeep\": 5\n  }\n}",
    "responseElements": [
      [
        "tableBucketARN",
        "JSON Body",
        "str",
        "Returned tableBucketARN field."
      ],
      [
        "configuration",
        "JSON Body",
        "dict",
        "Returned configuration field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake/maintenance\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN}/maintenance HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "CreateNamespace",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "PUT",
    "uri": "/tables/{tableBucketARN}/namespaces",
    "status": "implemented-and-validated",
    "iam": "s3tables:CreateNamespace",
    "summary": "Creates a logical database namespace (single-level or hierarchical) inside a Table Bucket.",
    "description": "Creates a logical database namespace (single-level or hierarchical) inside a Table Bucket. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:CreateNamespace.",
    "requestSyntax": "PUT /tables/{tableBucketARN}/namespaces HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...\nContent-Type: application/json\nContent-Length: 83\n\n{\n  \"namespace\": [\n    \"sales\"\n  ],\n  \"properties\": {\n    \"owner\": \"data-eng\"\n  }\n}",
    "requestParams": [
      [
        "namespace",
        "JSON Body",
        "Array<string>",
        "Yes",
        "Namespace path segments (e.g. [\"sales\"] or [\"sales\", \"eu\"])."
      ],
      [
        "properties",
        "JSON Body",
        "Map<string,string>",
        "Optional",
        "Arbitrary key/value metadata."
      ]
    ],
    "requestBody": [
      [
        "namespace",
        "list",
        "Yes",
        "Field namespace in JSON request payload."
      ],
      [
        "properties",
        "dict",
        "Yes",
        "Field properties in JSON request payload."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"tableBucketARN\": \"arn:aws:s3tables:us-east-1:000000000000:bucket/analytics-lake\",\n  \"namespace\": [\n    \"sales\"\n  ],\n  \"properties\": {\n    \"owner\": \"data-eng\"\n  }\n}",
    "responseElements": [
      [
        "tableBucketARN",
        "JSON Body",
        "str",
        "Returned tableBucketARN field."
      ],
      [
        "namespace",
        "JSON Body",
        "list",
        "Returned namespace field."
      ],
      [
        "properties",
        "JSON Body",
        "dict",
        "Returned properties field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "ConflictException",
        "409 Conflict",
        "Namespace already exists."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/tables/analytics-lake/namespaces\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"namespace\": [\n    \"sales\"\n  ],\n  \"properties\": {\n    \"owner\": \"data-eng\"\n  }\n}'",
    "httpExample": "PUT /tables/{tableBucketARN}/namespaces HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "ListNamespaces",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}/namespaces?prefix={Prefix}",
    "status": "implemented-and-validated",
    "iam": "s3tables:ListNamespaces",
    "summary": "Lists namespaces inside a Table Bucket.",
    "description": "Lists namespaces inside a Table Bucket. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:ListNamespaces.",
    "requestSyntax": "GET /tables/{tableBucketARN}/namespaces?prefix={Prefix} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "tableBucketARN",
        "URI Path",
        "string",
        "Yes",
        "Target Table Bucket."
      ],
      [
        "prefix",
        "Query",
        "string",
        "Optional",
        "Optional namespace prefix filter."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"namespaces\": [\n    {\n      \"namespace\": [\n        \"sales\"\n      ],\n      \"properties\": {\n        \"owner\": \"data-eng\"\n      }\n    }\n  ]\n}",
    "responseElements": [
      [
        "namespaces",
        "JSON Body",
        "list",
        "Returned namespaces field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake/namespaces\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN}/namespaces?prefix={Prefix} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetNamespace",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetNamespace",
    "summary": "Returns properties and metadata of a specific namespace.",
    "description": "Returns properties and metadata of a specific namespace. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:GetNamespace.",
    "requestSyntax": "GET /tables/{tableBucketARN}/namespaces/{namespace} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "tableBucketARN / namespace",
        "URI Path",
        "string",
        "Yes",
        "Target Table Bucket and namespace name."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"namespace\": [\n    \"sales\"\n  ],\n  \"properties\": {\n    \"owner\": \"data-eng\"\n  }\n}",
    "responseElements": [
      [
        "namespace",
        "JSON Body",
        "list",
        "Returned namespace field."
      ],
      [
        "properties",
        "JSON Body",
        "dict",
        "Returned properties field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NotFoundException",
        "404 Not Found",
        "Namespace does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN}/namespaces/{namespace} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteNamespace",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "DELETE",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}",
    "status": "implemented-and-validated",
    "iam": "s3tables:DeleteNamespace",
    "summary": "Deletes an empty namespace from a Table Bucket (fails closed with 409 Conflict if tables remain).",
    "description": "Deletes an empty namespace from a Table Bucket (fails closed with 409 Conflict if tables remain). Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:DeleteNamespace.",
    "requestSyntax": "DELETE /tables/{tableBucketARN}/namespaces/{namespace} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "tableBucketARN / namespace",
        "URI Path",
        "string",
        "Yes",
        "Target Table Bucket and empty namespace."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "ConflictException",
        "409 Conflict",
        "Namespace still contains tables."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /tables/{tableBucketARN}/namespaces/{namespace} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "CreateTable",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "PUT",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables",
    "status": "implemented-and-validated",
    "iam": "s3tables:CreateTable",
    "summary": "Creates an Apache Iceberg Format v2 table and commits its initial v1.metadata.json with typed schema and partition spec.",
    "description": "Creates an Apache Iceberg Format v2 table and commits its initial v1.metadata.json with typed schema and partition spec. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:CreateTable.",
    "requestSyntax": "PUT /tables/{tableBucketARN}/namespaces/{namespace}/tables HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...\nContent-Type: application/json\nContent-Length: 487\n\n{\n  \"name\": \"orders\",\n  \"format\": \"ICEBERG\",\n  \"metadata\": {\n    \"iceberg\": {\n      \"schema\": {\n        \"fields\": [\n          {\n            \"name\": \"order_id\",\n            \"type\": \"long\",\n            \"required\": true\n          },\n          {\n            \"name\": \"region\",\n            \"type\": \"string\",\n            \"required\": true\n          },\n          {\n            \"name\": \"amount\",\n            \"type\": \"double\",\n            \"required\": false\n          }\n        ]\n      }\n    }\n  }\n}",
    "requestParams": [
      [
        "name",
        "JSON Body",
        "string",
        "Yes",
        "Table name."
      ],
      [
        "format",
        "JSON Body",
        "'ICEBERG'",
        "Yes",
        "Open table format (Apache Iceberg v2)."
      ],
      [
        "metadata.iceberg.schema",
        "JSON Body",
        "Iceberg Schema",
        "Optional",
        "Initial typed column definitions and partition transforms."
      ]
    ],
    "requestBody": [
      [
        "name",
        "str",
        "Yes",
        "Field name in JSON request payload."
      ],
      [
        "format",
        "str",
        "Yes",
        "Field format in JSON request payload."
      ],
      [
        "metadata",
        "dict",
        "Yes",
        "Field metadata in JSON request payload."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"tableARN\": \"arn:aws:s3tables:us-east-1:000000000000:bucket/analytics-lake/table/orders\",\n  \"versionToken\": \"v1-cas-token\",\n  \"metadataLocation\": \"s3://analytics-lake/sales/orders/metadata/v1.metadata.json\"\n}",
    "responseElements": [
      [
        "tableARN",
        "JSON Body",
        "str",
        "Returned tableARN field."
      ],
      [
        "versionToken",
        "JSON Body",
        "str",
        "Returned versionToken field."
      ],
      [
        "metadataLocation",
        "JSON Body",
        "str",
        "Returned metadataLocation field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "ConflictException",
        "409 Conflict",
        "Table already exists in this namespace."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"name\": \"orders\",\n  \"format\": \"ICEBERG\",\n  \"metadata\": {\n    \"iceberg\": {\n      \"schema\": {\n        \"fields\": [\n          {\n            \"name\": \"order_id\",\n            \"type\": \"long\",\n            \"required\": true\n          },\n          {\n            \"name\": \"region\",\n            \"type\": \"string\",\n            \"required\": true\n          },\n          {\n            \"name\": \"amount\",\n            \"type\": \"double\",\n            \"required\": false\n          }\n        ]\n      }\n    }\n  }\n}'",
    "httpExample": "PUT /tables/{tableBucketARN}/namespaces/{namespace}/tables HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "ListTables",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables",
    "status": "implemented-and-validated",
    "iam": "s3tables:ListTables",
    "summary": "Lists Iceberg tables within a namespace (or across the Table Bucket).",
    "description": "Lists Iceberg tables within a namespace (or across the Table Bucket). Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:ListTables.",
    "requestSyntax": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "tableBucketARN / namespace",
        "URI Path",
        "string",
        "Yes",
        "Target warehouse and namespace."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"tables\": [\n    {\n      \"name\": \"orders\",\n      \"namespace\": [\n        \"sales\"\n      ],\n      \"type\": \"customer\",\n      \"tableARN\": \"arn:aws:s3tables:us-east-1:000000000000:bucket/analytics-lake/table/orders\"\n    }\n  ]\n}",
    "responseElements": [
      [
        "tables",
        "JSON Body",
        "list",
        "Returned tables field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetTable",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTable",
    "summary": "Returns full table identity, UUID, warehouse S3 location, current metadataLocation, and CAS versionToken.",
    "description": "Returns full table identity, UUID, warehouse S3 location, current metadataLocation, and CAS versionToken. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:GetTable.",
    "requestSyntax": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "tableBucketARN / namespace / name",
        "URI Path",
        "string",
        "Yes",
        "Table coordinates."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"name\": \"orders\",\n  \"namespace\": [\n    \"sales\"\n  ],\n  \"format\": \"ICEBERG\",\n  \"versionToken\": \"v2-cas-token\",\n  \"metadataLocation\": \"s3://analytics-lake/sales/orders/metadata/v2.metadata.json\",\n  \"warehouseLocation\": \"s3://analytics-lake/sales/orders\"\n}",
    "responseElements": [
      [
        "name",
        "JSON Body",
        "str",
        "Returned name field."
      ],
      [
        "namespace",
        "JSON Body",
        "list",
        "Returned namespace field."
      ],
      [
        "format",
        "JSON Body",
        "str",
        "Returned format field."
      ],
      [
        "versionToken",
        "JSON Body",
        "str",
        "Returned versionToken field."
      ],
      [
        "metadataLocation",
        "JSON Body",
        "str",
        "Returned metadataLocation field."
      ],
      [
        "warehouseLocation",
        "JSON Body",
        "str",
        "Returned warehouseLocation field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NotFoundException",
        "404 Not Found",
        "Table does not exist."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteTable",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "DELETE",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}?purge={Bool}",
    "status": "implemented-and-validated",
    "iam": "s3tables:DeleteTable",
    "summary": "Drops a table from the catalog and optionally purges underlying metadata and Parquet data files.",
    "description": "Drops a table from the catalog and optionally purges underlying metadata and Parquet data files. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:DeleteTable.",
    "requestSyntax": "DELETE /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}?purge={Bool} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "purge",
        "Query",
        "boolean (default false)",
        "Optional",
        "When true, schedules deletion of underlying table metadata and Parquet files."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NotFoundException",
        "404 Not Found",
        "Table does not exist."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}?purge={Bool} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "RenameTable",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "PUT",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/rename",
    "status": "implemented-and-validated",
    "iam": "s3tables:RenameTable",
    "summary": "Atomically renames an Iceberg table within its current namespace or moves it across namespaces in the same Table Bucket.",
    "description": "Atomically renames an Iceberg table within its current namespace or moves it across namespaces in the same Table Bucket. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:RenameTable.",
    "requestSyntax": "PUT /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/rename HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...\nContent-Type: application/json\nContent-Length: 63\n\n{\n  \"newNamespaceName\": \"curated\",\n  \"newName\": \"orders_gold\"\n}",
    "requestParams": [
      [
        "newNamespaceName",
        "JSON Body",
        "string",
        "Optional",
        "Destination namespace (defaults to current namespace)."
      ],
      [
        "newName",
        "JSON Body",
        "string",
        "Yes",
        "New table name."
      ]
    ],
    "requestBody": [
      [
        "newNamespaceName",
        "str",
        "Yes",
        "Field newNamespaceName in JSON request payload."
      ],
      [
        "newName",
        "str",
        "Yes",
        "Field newName in JSON request payload."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"namespace\": [\n    \"curated\"\n  ],\n  \"name\": \"orders_gold\",\n  \"status\": \"RENAMED\"\n}",
    "responseElements": [
      [
        "namespace",
        "JSON Body",
        "list",
        "Returned namespace field."
      ],
      [
        "name",
        "JSON Body",
        "str",
        "Returned name field."
      ],
      [
        "status",
        "JSON Body",
        "str",
        "Returned status field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "ConflictException",
        "409 Conflict",
        "Destination table name already exists."
      ],
      [
        "NotFoundException",
        "404 Not Found",
        "Source table or destination namespace does not exist."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders/rename\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"Content-Type: application/json\" -d '{\"newNamespaceName\": \"curated\", \"newName\": \"orders_gold\"}'",
    "httpExample": "PUT /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/rename HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetTableMetadataLocation",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/metadata-location",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTableMetadataLocation",
    "summary": "Returns the table's current Iceberg metadata.json pointer and optimistic CAS versionToken.",
    "description": "Returns the table's current Iceberg metadata.json pointer and optimistic CAS versionToken. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:GetTableMetadataLocation.",
    "requestSyntax": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/metadata-location HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "tableBucketARN / namespace / name",
        "URI Path",
        "string",
        "Yes",
        "Table coordinates."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"versionToken\": \"v2-cas-token\",\n  \"metadataLocation\": \"s3://analytics-lake/sales/orders/metadata/v2.metadata.json\",\n  \"warehouseLocation\": \"s3://analytics-lake/sales/orders\"\n}",
    "responseElements": [
      [
        "versionToken",
        "JSON Body",
        "str",
        "Returned versionToken field."
      ],
      [
        "metadataLocation",
        "JSON Body",
        "str",
        "Returned metadataLocation field."
      ],
      [
        "warehouseLocation",
        "JSON Body",
        "str",
        "Returned warehouseLocation field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders/metadata-location\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/metadata-location HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "UpdateTableMetadataLocation",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "PUT",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/metadata-location",
    "status": "implemented-and-validated",
    "iam": "s3tables:UpdateTableMetadataLocation",
    "summary": "Atomically swaps the table's Iceberg metadataLocation pointer using Compare-And-Swap (versionToken).",
    "description": "Atomically swaps the table's Iceberg metadataLocation pointer using Compare-And-Swap (versionToken). Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:UpdateTableMetadataLocation.",
    "requestSyntax": "PUT /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/metadata-location HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...\nContent-Type: application/json\nContent-Length: 120\n\n{\n  \"versionToken\": \"v2-cas-token\",\n  \"metadataLocation\": \"s3://analytics-lake/sales/orders/metadata/v3.metadata.json\"\n}",
    "requestParams": [
      [
        "versionToken",
        "JSON Body",
        "string",
        "Yes",
        "Expected current versionToken; mismatch fails closed with 409 Conflict."
      ],
      [
        "metadataLocation",
        "JSON Body",
        "s3:// URI",
        "Yes",
        "New immutable Iceberg metadata.json location."
      ]
    ],
    "requestBody": [
      [
        "versionToken",
        "str",
        "Yes",
        "Field versionToken in JSON request payload."
      ],
      [
        "metadataLocation",
        "str",
        "Yes",
        "Field metadataLocation in JSON request payload."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"versionToken\": \"v3-cas-token\",\n  \"metadataLocation\": \"s3://analytics-lake/sales/orders/metadata/v3.metadata.json\"\n}",
    "responseElements": [
      [
        "versionToken",
        "JSON Body",
        "str",
        "Returned versionToken field."
      ],
      [
        "metadataLocation",
        "JSON Body",
        "str",
        "Returned metadataLocation field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "ConflictException",
        "409 Conflict",
        "Concurrent writer already advanced versionToken (optimistic CAS guard)."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders/metadata-location\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"versionToken\": \"v2-cas-token\",\n  \"metadataLocation\": \"s3://analytics-lake/sales/orders/metadata/v3.metadata.json\"\n}'",
    "httpExample": "PUT /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/metadata-location HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PutTablePolicy",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "PUT",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/policy",
    "status": "implemented-and-validated",
    "iam": "s3tables:PutTablePolicy",
    "summary": "Attaches a fine-grained resource-based JSON policy to an individual Iceberg table.",
    "description": "Attaches a fine-grained resource-based JSON policy to an individual Iceberg table. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:PutTablePolicy.",
    "requestSyntax": "PUT /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/policy HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...\nContent-Type: application/json\nContent-Length: 71\n\n{\n  \"resourcePolicy\": \"{\\\"Version\\\":\\\"2012-10-17\\\",\\\"Statement\\\":[]}\"\n}",
    "requestParams": [
      [
        "resourcePolicy",
        "JSON Body",
        "JSON policy string",
        "Yes",
        "Table-level access policy."
      ]
    ],
    "requestBody": [
      [
        "resourcePolicy",
        "str",
        "Yes",
        "Field resourcePolicy in JSON request payload."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"name\": \"orders\",\n  \"resourcePolicy\": \"{\\\"Version\\\":\\\"2012-10-17\\\",\\\"Statement\\\":[]}\"\n}",
    "responseElements": [
      [
        "name",
        "JSON Body",
        "str",
        "Returned name field."
      ],
      [
        "resourcePolicy",
        "JSON Body",
        "str",
        "Returned resourcePolicy field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders/policy\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"resourcePolicy\": \"{\\\"Version\\\":\\\"2012-10-17\\\",\\\"Statement\\\":[]}\"\n}'",
    "httpExample": "PUT /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/policy HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetTablePolicy",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/policy",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTablePolicy",
    "summary": "Retrieves the resource-based JSON policy attached to a table.",
    "description": "Retrieves the resource-based JSON policy attached to a table. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:GetTablePolicy.",
    "requestSyntax": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/policy HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"name\": \"orders\",\n  \"resourcePolicy\": \"{\\\"Version\\\":\\\"2012-10-17\\\",\\\"Statement\\\":[]}\"\n}",
    "responseElements": [
      [
        "name",
        "JSON Body",
        "str",
        "Returned name field."
      ],
      [
        "resourcePolicy",
        "JSON Body",
        "str",
        "Returned resourcePolicy field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ],
      [
        "NotFoundException",
        "404 Not Found",
        "No table policy configured."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders/policy\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/policy HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DeleteTablePolicy",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "DELETE",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/policy",
    "status": "implemented-and-validated",
    "iam": "s3tables:DeleteTablePolicy",
    "summary": "Deletes the resource-based policy attached to a table.",
    "description": "Deletes the resource-based policy attached to a table. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:DeleteTablePolicy.",
    "requestSyntax": "DELETE /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/policy HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders/policy\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "DELETE /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/policy HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "PutTableMaintenanceConfiguration",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "PUT",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/maintenance",
    "status": "implemented-and-validated",
    "iam": "s3tables:PutTableMaintenanceConfiguration",
    "summary": "Configures per-table Iceberg compaction, snapshot expiration, and unreferenced file removal policies.",
    "description": "Configures per-table Iceberg compaction, snapshot expiration, and unreferenced file removal policies. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:PutTableMaintenanceConfiguration.",
    "requestSyntax": "PUT /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/maintenance HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...\nContent-Type: application/json\nContent-Length: 158\n\n{\n  \"snapshotExpirationEnabled\": true,\n  \"maxSnapshotAgeHours\": 72,\n  \"minSnapshotsToKeep\": 3,\n  \"orphanFileCleanupEnabled\": true,\n  \"orphanMinAgeHours\": 24\n}",
    "requestParams": [
      [
        "maxSnapshotAgeHours / minSnapshotsToKeep / orphanMinAgeHours",
        "JSON Body",
        "integer",
        "Optional",
        "Per-table maintenance overrides."
      ]
    ],
    "requestBody": [
      [
        "snapshotExpirationEnabled",
        "bool",
        "Yes",
        "Field snapshotExpirationEnabled in JSON request payload."
      ],
      [
        "maxSnapshotAgeHours",
        "int",
        "Yes",
        "Field maxSnapshotAgeHours in JSON request payload."
      ],
      [
        "minSnapshotsToKeep",
        "int",
        "Yes",
        "Field minSnapshotsToKeep in JSON request payload."
      ],
      [
        "orphanFileCleanupEnabled",
        "bool",
        "Yes",
        "Field orphanFileCleanupEnabled in JSON request payload."
      ],
      [
        "orphanMinAgeHours",
        "int",
        "Yes",
        "Field orphanMinAgeHours in JSON request payload."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"name\": \"orders\",\n  \"status\": \"UPDATED\"\n}",
    "responseElements": [
      [
        "name",
        "JSON Body",
        "str",
        "Returned name field."
      ],
      [
        "status",
        "JSON Body",
        "str",
        "Returned status field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders/maintenance\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"snapshotExpirationEnabled\": true,\n  \"maxSnapshotAgeHours\": 72,\n  \"minSnapshotsToKeep\": 3,\n  \"orphanFileCleanupEnabled\": true,\n  \"orphanMinAgeHours\": 24\n}'",
    "httpExample": "PUT /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/maintenance HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetTableMaintenanceConfiguration",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/maintenance",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTableMaintenanceConfiguration",
    "summary": "Returns the effective maintenance policy (snapshot expiration and orphan cleanup) for a table.",
    "description": "Returns the effective maintenance policy (snapshot expiration and orphan cleanup) for a table. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:GetTableMaintenanceConfiguration.",
    "requestSyntax": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/maintenance HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"name\": \"orders\",\n  \"configuration\": {\n    \"snapshotExpirationEnabled\": true,\n    \"maxSnapshotAgeHours\": 72,\n    \"minSnapshotsToKeep\": 3\n  }\n}",
    "responseElements": [
      [
        "name",
        "JSON Body",
        "str",
        "Returned name field."
      ],
      [
        "configuration",
        "JSON Body",
        "dict",
        "Returned configuration field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders/maintenance\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/maintenance HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "GetTableMaintenanceJobStatus",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/maintenance-job-status",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTableMaintenanceJobStatus",
    "summary": "Reports latest execution status of background Iceberg snapshot expiration, compaction, and unreferenced file removal jobs.",
    "description": "Reports latest execution status of background Iceberg snapshot expiration, compaction, and unreferenced file removal jobs. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:GetTableMaintenanceJobStatus.",
    "requestSyntax": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/maintenance-job-status HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"tableName\": \"orders\",\n  \"status\": {\n    \"icebergSnapshotManagement\": {\n      \"status\": \"Successful\"\n    },\n    \"icebergUnreferencedFileRemoval\": {\n      \"status\": \"Successful\"\n    }\n  }\n}",
    "responseElements": [
      [
        "tableName",
        "JSON Body",
        "str",
        "Returned tableName field."
      ],
      [
        "status",
        "JSON Body",
        "dict",
        "Returned status field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders/maintenance-job-status\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/maintenance-job-status HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "PreviewTable",
    "service": "AWS S3 Tables REST API (:8080/tables)",
    "group": "s3tables-control",
    "groupTitle": "11.9 AWS S3 Tables Control Plane (:8080/tables)",
    "method": "GET",
    "uri": "/tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/preview?snapshotId={SnapId}&columns={Cols}&limit={Limit}",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTableData",
    "summary": "Executes a zero-Hadoop pure-Java PAR1 Parquet column-projected preview scan with optional snapshot time-travel.",
    "description": "Executes a zero-Hadoop pure-Java PAR1 Parquet column-projected preview scan with optional snapshot time-travel. Operates directly over the built-in zero-PostgreSQL table-store catalog (Ratis-replicated in HA3 cluster mode) and stores underlying Parquet data and metadata through Magrathea's Modular Saving Pipeline.",
    "authNotes": "Authenticate via AWS SigV4 (service s3tables or s3), Bearer token, or Protected Basic; requires s3tables:GetTableData.",
    "requestSyntax": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/preview?snapshotId={SnapId}&columns={Cols}&limit={Limit} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: AWS4-HMAC-SHA256 Credential=AKIA.../20261230/us-east-1/s3tables/aws4_request, ...",
    "requestParams": [
      [
        "snapshotId / asOfTimestampMs",
        "Query",
        "long",
        "Optional",
        "Time-travel target snapshot ID or epoch millisecond timestamp."
      ],
      [
        "columns",
        "Query",
        "comma-separated names",
        "Optional",
        "Projected Parquet columns read via targeted HTTP 206 Range GET."
      ],
      [
        "limit",
        "Query",
        "integer (1..500, default 50)",
        "Optional",
        "Maximum preview rows returned."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"columns\": [\n    \"order_id\",\n    \"region\",\n    \"amount\"\n  ],\n  \"rows\": [\n    [\n      1001,\n      \"EU\",\n      249.5\n    ]\n  ],\n  \"snapshotId\": 1\n}",
    "responseElements": [
      [
        "columns",
        "JSON Body",
        "list",
        "Returned columns field."
      ],
      [
        "rows",
        "JSON Body",
        "list",
        "Returned rows field."
      ],
      [
        "snapshotId",
        "JSON Body",
        "int",
        "Returned snapshotId field."
      ]
    ],
    "errors": [
      [
        "AccessDenied",
        "403 Forbidden",
        "Authenticated principal lacks the required IAM permission, an explicit Deny statement matched, PublicAccessBlock blocked a public grant, or x-amz-expected-bucket-owner mismatched."
      ],
      [
        "SignatureDoesNotMatch",
        "403 Forbidden",
        "Computed AWS SigV4 HMAC-SHA256 signature or x-amz-content-sha256 payload digest did not match the request."
      ],
      [
        "ExpiredToken",
        "400 Bad Request",
        "Supplied STS X-Amz-Security-Token or presigned URL X-Amz-Expires window has expired."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/tables/analytics-lake/namespaces/sales/tables/orders/preview\" \\\n  --aws-sigv4 \"aws:amz:us-east-1:s3tables\" -u \"$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY\"",
    "httpExample": "GET /tables/{tableBucketARN}/namespaces/{namespace}/tables/{name}/preview?snapshotId={SnapId}&columns={Cols}&limit={Limit} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "IcebergExchangeOAuthToken",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "POST",
    "uri": "/iceberg/v1/oauth/tokens",
    "status": "implemented-and-validated",
    "iam": "Valid AccessKey:SecretKey or client_id/client_secret",
    "summary": "Exchanges client credentials (application/x-www-form-urlencoded) for a Bearer OAuth2 token used by Spark, DuckDB, PyIceberg, Polars, and Trino.",
    "description": "Exchanges client credentials (application/x-www-form-urlencoded) for a Bearer OAuth2 token used by Spark, DuckDB, PyIceberg, Polars, and Trino. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "POST /iceberg/v1/oauth/tokens HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>\nContent-Type: application/json\nContent-Length: 74\n\n{\n  \"grant_type\": \"client_credentials\",\n  \"credential\": \"AKIA...:secret\"\n}",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [
      [
        "grant_type",
        "str",
        "Yes",
        "Iceberg REST v1 grant_type field."
      ],
      [
        "credential",
        "str",
        "Yes",
        "Iceberg REST v1 credential field."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"access_token\": \"mgt_ice_...\",\n  \"token_type\": \"bearer\",\n  \"issued_token_type\": \"urn:ietf:params:oauth:token-type:access_token\",\n  \"expires_in\": 3600\n}",
    "responseElements": [
      [
        "access_token",
        "JSON Body",
        "str",
        "Iceberg REST v1 access_token response field."
      ],
      [
        "token_type",
        "JSON Body",
        "str",
        "Iceberg REST v1 token_type response field."
      ],
      [
        "issued_token_type",
        "JSON Body",
        "str",
        "Iceberg REST v1 issued_token_type response field."
      ],
      [
        "expires_in",
        "JSON Body",
        "int",
        "Iceberg REST v1 expires_in response field."
      ]
    ],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X POST \"http://127.0.0.1:8080/iceberg/v1/oauth/tokens\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"grant_type\": \"client_credentials\",\n  \"credential\": \"AKIA...:secret\"\n}'",
    "httpExample": "POST /iceberg/v1/oauth/tokens HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "IcebergGetConfig",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "GET",
    "uri": "/iceberg/v1/config?warehouse={Warehouse}",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTableBucket",
    "summary": "Negotiates catalog prefix, s3.endpoint, s3.path-style-access=true, and supported REST v1 endpoints for an Iceberg query engine.",
    "description": "Negotiates catalog prefix, s3.endpoint, s3.path-style-access=true, and supported REST v1 endpoints for an Iceberg query engine. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "GET /iceberg/v1/config?warehouse={Warehouse} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"defaults\": {\n    \"s3.endpoint\": \"http://127.0.0.1:8080\",\n    \"s3.path-style-access\": \"true\",\n    \"s3.region\": \"us-east-1\"\n  },\n  \"overrides\": {\n    \"prefix\": \"analytics-lake\"\n  }\n}",
    "responseElements": [
      [
        "defaults",
        "JSON Body",
        "dict",
        "Iceberg REST v1 defaults response field."
      ],
      [
        "overrides",
        "JSON Body",
        "dict",
        "Iceberg REST v1 overrides response field."
      ]
    ],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/iceberg/v1/config\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\"",
    "httpExample": "GET /iceberg/v1/config?warehouse={Warehouse} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "IcebergListNamespaces",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "GET",
    "uri": "/iceberg/v1/{prefix}/namespaces?parent={Parent}",
    "status": "implemented-and-validated",
    "iam": "s3tables:ListNamespaces",
    "summary": "Lists top-level or child namespaces under warehouse {prefix} per the Apache Iceberg REST OpenAPI specification.",
    "description": "Lists top-level or child namespaces under warehouse {prefix} per the Apache Iceberg REST OpenAPI specification. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "GET /iceberg/v1/{prefix}/namespaces?parent={Parent} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"namespaces\": [\n    [\n      \"sales\"\n    ],\n    [\n      \"s3_metadata\"\n    ]\n  ]\n}",
    "responseElements": [
      [
        "namespaces",
        "JSON Body",
        "list",
        "Iceberg REST v1 namespaces response field."
      ]
    ],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\"",
    "httpExample": "GET /iceberg/v1/{prefix}/namespaces?parent={Parent} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "IcebergCreateNamespace",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "POST",
    "uri": "/iceberg/v1/{prefix}/namespaces",
    "status": "implemented-and-validated",
    "iam": "s3tables:CreateNamespace",
    "summary": "Creates a namespace and returns its canonical levels array and properties map.",
    "description": "Creates a namespace and returns its canonical levels array and properties map. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "POST /iceberg/v1/{prefix}/namespaces HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>\nContent-Type: application/json\nContent-Length: 103\n\n{\n  \"namespace\": [\n    \"sales\"\n  ],\n  \"properties\": {\n    \"location\": \"s3://analytics-lake/sales\"\n  }\n}",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [
      [
        "namespace",
        "list",
        "Yes",
        "Iceberg REST v1 namespace field."
      ],
      [
        "properties",
        "dict",
        "Yes",
        "Iceberg REST v1 properties field."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"namespace\": [\n    \"sales\"\n  ],\n  \"properties\": {\n    \"location\": \"s3://analytics-lake/sales\"\n  }\n}",
    "responseElements": [
      [
        "namespace",
        "JSON Body",
        "list",
        "Iceberg REST v1 namespace response field."
      ],
      [
        "properties",
        "JSON Body",
        "dict",
        "Iceberg REST v1 properties response field."
      ]
    ],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X POST \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"namespace\": [\n    \"sales\"\n  ],\n  \"properties\": {\n    \"location\": \"s3://analytics-lake/sales\"\n  }\n}'",
    "httpExample": "POST /iceberg/v1/{prefix}/namespaces HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "IcebergLoadNamespaceMetadata",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "GET",
    "uri": "/iceberg/v1/{prefix}/namespaces/{namespace}",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetNamespace",
    "summary": "Loads properties for a namespace (multi-level namespaces use 0x1F unit separator encoding).",
    "description": "Loads properties for a namespace (multi-level namespaces use 0x1F unit separator encoding). Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "GET /iceberg/v1/{prefix}/namespaces/{namespace} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"namespace\": [\n    \"sales\"\n  ],\n  \"properties\": {\n    \"owner\": \"bi\"\n  }\n}",
    "responseElements": [
      [
        "namespace",
        "JSON Body",
        "list",
        "Iceberg REST v1 namespace response field."
      ],
      [
        "properties",
        "JSON Body",
        "dict",
        "Iceberg REST v1 properties response field."
      ]
    ],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces/sales\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\"",
    "httpExample": "GET /iceberg/v1/{prefix}/namespaces/{namespace} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "IcebergNamespaceExists",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "HEAD",
    "uri": "/iceberg/v1/{prefix}/namespaces/{namespace}",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetNamespace",
    "summary": "Checks whether a namespace exists (returns 204 No Content or 404 NotFoundException).",
    "description": "Checks whether a namespace exists (returns 204 No Content or 404 NotFoundException). Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "HEAD /iceberg/v1/{prefix}/namespaces/{namespace} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X HEAD \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces/sales\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\"",
    "httpExample": "HEAD /iceberg/v1/{prefix}/namespaces/{namespace} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "IcebergDropNamespace",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "DELETE",
    "uri": "/iceberg/v1/{prefix}/namespaces/{namespace}",
    "status": "implemented-and-validated",
    "iam": "s3tables:DeleteNamespace",
    "summary": "Drops an empty namespace from the Iceberg catalog.",
    "description": "Drops an empty namespace from the Iceberg catalog. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "DELETE /iceberg/v1/{prefix}/namespaces/{namespace} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces/sales\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\"",
    "httpExample": "DELETE /iceberg/v1/{prefix}/namespaces/{namespace} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "IcebergUpdateNamespaceProperties",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "POST",
    "uri": "/iceberg/v1/{prefix}/namespaces/{namespace}/properties",
    "status": "implemented-and-validated",
    "iam": "s3tables:CreateNamespace",
    "summary": "Atomically applies property updates and key removals on a namespace.",
    "description": "Atomically applies property updates and key removals on a namespace. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "POST /iceberg/v1/{prefix}/namespaces/{namespace}/properties HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>\nContent-Type: application/json\nContent-Length: 88\n\n{\n  \"updates\": {\n    \"retention\": \"90d\"\n  },\n  \"removals\": [\n    \"deprecated_flag\"\n  ]\n}",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [
      [
        "updates",
        "dict",
        "Yes",
        "Iceberg REST v1 updates field."
      ],
      [
        "removals",
        "list",
        "Yes",
        "Iceberg REST v1 removals field."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"updated\": [\n    \"retention\"\n  ],\n  \"removed\": [\n    \"deprecated_flag\"\n  ],\n  \"missing\": []\n}",
    "responseElements": [
      [
        "updated",
        "JSON Body",
        "list",
        "Iceberg REST v1 updated response field."
      ],
      [
        "removed",
        "JSON Body",
        "list",
        "Iceberg REST v1 removed response field."
      ],
      [
        "missing",
        "JSON Body",
        "list",
        "Iceberg REST v1 missing response field."
      ]
    ],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X POST \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces/sales/properties\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"updates\": {\n    \"retention\": \"90d\"\n  },\n  \"removals\": [\n    \"deprecated_flag\"\n  ]\n}'",
    "httpExample": "POST /iceberg/v1/{prefix}/namespaces/{namespace}/properties HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "IcebergListTables",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "GET",
    "uri": "/iceberg/v1/{prefix}/namespaces/{namespace}/tables",
    "status": "implemented-and-validated",
    "iam": "s3tables:ListTables",
    "summary": "Lists all TableIdentifiers (namespace + name) inside the specified namespace.",
    "description": "Lists all TableIdentifiers (namespace + name) inside the specified namespace. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "GET /iceberg/v1/{prefix}/namespaces/{namespace}/tables HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"identifiers\": [\n    {\n      \"namespace\": [\n        \"sales\"\n      ],\n      \"name\": \"orders\"\n    }\n  ]\n}",
    "responseElements": [
      [
        "identifiers",
        "JSON Body",
        "list",
        "Iceberg REST v1 identifiers response field."
      ]
    ],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces/sales/tables\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\"",
    "httpExample": "GET /iceberg/v1/{prefix}/namespaces/{namespace}/tables HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "IcebergCreateTable",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "POST",
    "uri": "/iceberg/v1/{prefix}/namespaces/{namespace}/tables",
    "status": "implemented-and-validated",
    "iam": "s3tables:CreateTable",
    "summary": "Creates (or stages for transactional creation when stage-create=true) an Apache Iceberg Format v2 table and vends optional S3 storage credentials.",
    "description": "Creates (or stages for transactional creation when stage-create=true) an Apache Iceberg Format v2 table and vends optional S3 storage credentials. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "POST /iceberg/v1/{prefix}/namespaces/{namespace}/tables HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>\nContent-Type: application/json\nContent-Length: 214\n\n{\n  \"name\": \"orders\",\n  \"schema\": {\n    \"type\": \"struct\",\n    \"fields\": [\n      {\n        \"id\": 1,\n        \"name\": \"id\",\n        \"required\": true,\n        \"type\": \"long\"\n      }\n    ]\n  },\n  \"stage-create\": false\n}",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [
      [
        "name",
        "str",
        "Yes",
        "Iceberg REST v1 name field."
      ],
      [
        "schema",
        "dict",
        "Yes",
        "Iceberg REST v1 schema field."
      ],
      [
        "stage-create",
        "bool",
        "Yes",
        "Iceberg REST v1 stage-create field."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"metadata-location\": \"s3://analytics-lake/sales/orders/metadata/v1.metadata.json\",\n  \"metadata\": {\n    \"format-version\": 2,\n    \"table-uuid\": \"550e8400-e29b-41d4-a716-446655440000\"\n  }\n}",
    "responseElements": [
      [
        "metadata-location",
        "JSON Body",
        "str",
        "Iceberg REST v1 metadata-location response field."
      ],
      [
        "metadata",
        "JSON Body",
        "dict",
        "Iceberg REST v1 metadata response field."
      ]
    ],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X POST \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces/sales/tables\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"name\": \"orders\",\n  \"schema\": {\n    \"type\": \"struct\",\n    \"fields\": [\n      {\n        \"id\": 1,\n        \"name\": \"id\",\n        \"required\": true,\n        \"type\": \"long\"\n      }\n    ]\n  },\n  \"stage-create\": false\n}'",
    "httpExample": "POST /iceberg/v1/{prefix}/namespaces/{namespace}/tables HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "IcebergLoadTable",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "GET",
    "uri": "/iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTable",
    "summary": "Loads current TableMetadata v2, snapshots, schemas, partition specs, and optional X-Iceberg-Access-Delegation vended S3 credentials.",
    "description": "Loads current TableMetadata v2, snapshots, schemas, partition specs, and optional X-Iceberg-Access-Delegation vended S3 credentials. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "GET /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"metadata-location\": \"s3://analytics-lake/sales/orders/metadata/v2.metadata.json\",\n  \"metadata\": {\n    \"format-version\": 2,\n    \"current-snapshot-id\": 1001\n  }\n}",
    "responseElements": [
      [
        "metadata-location",
        "JSON Body",
        "str",
        "Iceberg REST v1 metadata-location response field."
      ],
      [
        "metadata",
        "JSON Body",
        "dict",
        "Iceberg REST v1 metadata response field."
      ]
    ],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces/sales/tables/orders\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\"",
    "httpExample": "GET /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "IcebergTableExists",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "HEAD",
    "uri": "/iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}",
    "status": "implemented-and-validated",
    "iam": "s3tables:GetTable",
    "summary": "Checks whether an Iceberg table exists (204 No Content or 404 NoSuchTableException).",
    "description": "Checks whether an Iceberg table exists (204 No Content or 404 NoSuchTableException). Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "HEAD /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X HEAD \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces/sales/tables/orders\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\"",
    "httpExample": "HEAD /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "IcebergCommitTable",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "POST",
    "uri": "/iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}",
    "status": "implemented-and-validated",
    "iam": "s3tables:UpdateTableMetadataLocation",
    "summary": "Validates all optimistic concurrency requirements (assert-table-uuid, assert-ref-snapshot-id, assert-current-schema-id, assert-default-spec-id) and atomically commits metadata updates via CAS.",
    "description": "Validates all optimistic concurrency requirements (assert-table-uuid, assert-ref-snapshot-id, assert-current-schema-id, assert-default-spec-id) and atomically commits metadata updates via CAS. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "POST /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>\nContent-Type: application/json\nContent-Length: 246\n\n{\n  \"requirements\": [\n    {\n      \"type\": \"assert-ref-snapshot-id\",\n      \"ref\": \"main\",\n      \"snapshot-id\": 1001\n    }\n  ],\n  \"updates\": [\n    {\n      \"action\": \"add-snapshot\",\n      \"snapshot\": {\n        \"snapshot-id\": 1002\n      }\n    }\n  ]\n}",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [
      [
        "requirements",
        "list",
        "Yes",
        "Iceberg REST v1 requirements field."
      ],
      [
        "updates",
        "list",
        "Yes",
        "Iceberg REST v1 updates field."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"metadata-location\": \"s3://analytics-lake/sales/orders/metadata/v3.metadata.json\",\n  \"metadata\": {\n    \"format-version\": 2,\n    \"current-snapshot-id\": 1002\n  }\n}",
    "responseElements": [
      [
        "metadata-location",
        "JSON Body",
        "str",
        "Iceberg REST v1 metadata-location response field."
      ],
      [
        "metadata",
        "JSON Body",
        "dict",
        "Iceberg REST v1 metadata response field."
      ]
    ],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X POST \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces/sales/tables/orders\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"requirements\": [\n    {\n      \"type\": \"assert-ref-snapshot-id\",\n      \"ref\": \"main\",\n      \"snapshot-id\": 1001\n    }\n  ],\n  \"updates\": [\n    {\n      \"action\": \"add-snapshot\",\n      \"snapshot\": {\n        \"snapshot-id\": 1002\n      }\n    }\n  ]\n}'",
    "httpExample": "POST /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "IcebergDropTable",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "DELETE",
    "uri": "/iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}?purgeRequested={Bool}",
    "status": "implemented-and-validated",
    "iam": "s3tables:DeleteTable",
    "summary": "Drops an Iceberg table and purges underlying files when purgeRequested=true.",
    "description": "Drops an Iceberg table and purges underlying files when purgeRequested=true. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "DELETE /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}?purgeRequested={Bool} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 204 No Content\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/namespaces/sales/tables/orders\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\"",
    "httpExample": "DELETE /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}?purgeRequested={Bool} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "IcebergRenameTable",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "POST",
    "uri": "/iceberg/v1/{prefix}/tables/rename",
    "status": "implemented-and-validated",
    "iam": "s3tables:RenameTable",
    "summary": "Atomically renames an Iceberg table within or across namespaces.",
    "description": "Atomically renames an Iceberg table within or across namespaces. Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "POST /iceberg/v1/{prefix}/tables/rename HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>\nContent-Type: application/json\nContent-Length: 175\n\n{\n  \"source\": {\n    \"namespace\": [\n      \"sales\"\n    ],\n    \"name\": \"orders_staging\"\n  },\n  \"destination\": {\n    \"namespace\": [\n      \"sales\"\n    ],\n    \"name\": \"orders\"\n  }\n}",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [
      [
        "source",
        "dict",
        "Yes",
        "Iceberg REST v1 source field."
      ],
      [
        "destination",
        "dict",
        "Yes",
        "Iceberg REST v1 destination field."
      ]
    ],
    "responseSyntax": "HTTP/1.1 204 No Content\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X POST \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/tables/rename\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"source\": {\n    \"namespace\": [\n      \"sales\"\n    ],\n    \"name\": \"orders_staging\"\n  },\n  \"destination\": {\n    \"namespace\": [\n      \"sales\"\n    ],\n    \"name\": \"orders\"\n  }\n}'",
    "httpExample": "POST /iceberg/v1/{prefix}/tables/rename HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "IcebergCommitTransaction",
    "service": "Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "group": "iceberg-rest",
    "groupTitle": "11.10 Apache Iceberg REST Catalog v1 (:8080/iceberg/v1)",
    "method": "POST",
    "uri": "/iceberg/v1/{prefix}/transactions/commit",
    "status": "implemented-and-validated",
    "iam": "s3tables:UpdateTableMetadataLocation",
    "summary": "Atomically commits a multi-table Iceberg transaction (all-or-nothing CAS across multiple tables; returns 409 CommitFailedException on any requirement conflict).",
    "description": "Atomically commits a multi-table Iceberg transaction (all-or-nothing CAS across multiple tables; returns 409 CommitFailedException on any requirement conflict). Fully compliant with the Apache Iceberg REST Catalog v1 OpenAPI contract for Spark, Trino, DuckDB, PyIceberg, Polars, and Flink.",
    "authNotes": "Supports OAuth2 Bearer tokens (POST /iceberg/v1/oauth/tokens), AWS SigV4, and X-Iceberg-Access-Delegation: vended-credentials.",
    "requestSyntax": "POST /iceberg/v1/{prefix}/transactions/commit HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer <oauth2-or-sigv4-token>\nContent-Type: application/json\nContent-Length: 320\n\n{\n  \"table-changes\": [\n    {\n      \"identifier\": {\n        \"namespace\": [\n          \"sales\"\n        ],\n        \"name\": \"orders\"\n      },\n      \"requirements\": [\n        {\n          \"type\": \"assert-ref-snapshot-id\",\n          \"ref\": \"main\",\n          \"snapshot-id\": 1002\n        }\n      ],\n      \"updates\": []\n    }\n  ]\n}",
    "requestParams": [
      [
        "prefix",
        "URI Path",
        "string",
        "Conditional",
        "Warehouse Table Bucket name negotiated via GET /iceberg/v1/config."
      ],
      [
        "X-Iceberg-Access-Delegation",
        "Header",
        "vended-credentials",
        "Optional",
        "Requests vended S3 credentials in LoadTable/CreateTable responses."
      ]
    ],
    "requestBody": [
      [
        "table-changes",
        "list",
        "Yes",
        "Iceberg REST v1 table-changes field."
      ]
    ],
    "responseSyntax": "HTTP/1.1 204 No Content\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "NotAuthorizedException",
        "401 / 403",
        "Missing or invalid Bearer/SigV4 credentials."
      ],
      [
        "NoSuchNamespaceException / NoSuchTableException",
        "404 Not Found",
        "Target namespace or table does not exist."
      ],
      [
        "AlreadyExistsException",
        "409 Conflict",
        "Namespace or table already exists."
      ],
      [
        "CommitFailedException",
        "409 Conflict",
        "Optimistic CAS requirement (e.g. assert-ref-snapshot-id) failed due to a concurrent writer."
      ]
    ],
    "cliExample": "curl -X POST \"http://127.0.0.1:8080/iceberg/v1/analytics-lake/transactions/commit\" \\\n  -H \"Authorization: Bearer $ICEBERG_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"table-changes\": [\n    {\n      \"identifier\": {\n        \"namespace\": [\n          \"sales\"\n        ],\n        \"name\": \"orders\"\n      },\n      \"requirements\": [\n        {\n          \"type\": \"assert-ref-snapshot-id\",\n          \"ref\": \"main\",\n          \"snapshot-id\": 1002\n        }\n      ],\n      \"updates\": []\n    }\n  ]\n}'",
    "httpExample": "POST /iceberg/v1/{prefix}/transactions/commit HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "DriveGetStatus",
    "service": "Magrathea Drive Sync API (:8080/sync/v1)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "GET",
    "uri": "/sync/v1/status",
    "status": "implemented-and-validated",
    "iam": "Public capability probe",
    "summary": "Returns protocol readiness, latest monotonic delta cursor, and active Magrathea Drive capabilities.",
    "description": "Returns protocol readiness, latest monotonic delta cursor, and active Magrathea Drive capabilities. Layered directly over the unified S3 storage core so every mutation is immediately visible across S3, WebDAV, SMB, and Time Machine.",
    "authNotes": "Authenticate with Bearer token (POST /sync/v1/auth/token), Protected Basic, or AWS SigV4.",
    "requestSyntax": "GET /sync/v1/status HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_drv_...",
    "requestParams": [
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Conditional",
        "Target bucket and file key."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"protocol\": \"magrathea-drive-sync-v1\",\n  \"status\": \"Active\",\n  \"latestCursor\": 42\n}",
    "responseElements": [
      [
        "protocol",
        "JSON Body",
        "str",
        "Drive protocol response field."
      ],
      [
        "status",
        "JSON Body",
        "str",
        "Drive status response field."
      ],
      [
        "latestCursor",
        "JSON Body",
        "int",
        "Drive latestCursor response field."
      ]
    ],
    "errors": [
      [
        "Unauthorized",
        "401 Unauthorized",
        "Missing or expired Drive Bearer / Basic / SigV4 credentials."
      ],
      [
        "NoSuchBucket / NoSuchVersion",
        "404 Not Found",
        "Target bucket or versionId does not exist."
      ],
      [
        "ConflictPreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag mismatched due to concurrent edit; client saves local copy as .conflict-local."
      ]
    ],
    "cliExample": "magrathea sync pull team-files ~/Magrathea/team-files --on-demand\n# Direct REST call:\ncurl -X GET \"http://127.0.0.1:8080/sync/v1/status\" -H \"Authorization: Bearer $DRIVE_TOKEN\"",
    "httpExample": "GET /sync/v1/status HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DriveIssueAuthToken",
    "service": "Magrathea Drive Sync API (:8080/sync/v1)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "POST",
    "uri": "/sync/v1/auth/token",
    "status": "implemented-and-validated",
    "iam": "Valid Human Username + Password",
    "summary": "Authenticates a human user account and issues a time-bounded Bearer token for desktop/CLI Drive sync clients.",
    "description": "Authenticates a human user account and issues a time-bounded Bearer token for desktop/CLI Drive sync clients. Layered directly over the unified S3 storage core so every mutation is immediately visible across S3, WebDAV, SMB, and Time Machine.",
    "authNotes": "Authenticate with Bearer token (POST /sync/v1/auth/token), Protected Basic, or AWS SigV4.",
    "requestSyntax": "POST /sync/v1/auth/token HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_drv_...\nContent-Type: application/json\nContent-Length: 51\n\n{\n  \"username\": \"mario\",\n  \"password\": \"********\"\n}",
    "requestParams": [
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Conditional",
        "Target bucket and file key."
      ]
    ],
    "requestBody": [
      [
        "username",
        "str",
        "Yes",
        "Drive username parameter."
      ],
      [
        "password",
        "str",
        "Yes",
        "Drive password parameter."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"accessToken\": \"mgt_drv_...\",\n  \"principal\": \"mario\",\n  \"expiresAt\": \"2026-12-31T00:00:00Z\"\n}",
    "responseElements": [
      [
        "accessToken",
        "JSON Body",
        "str",
        "Drive accessToken response field."
      ],
      [
        "principal",
        "JSON Body",
        "str",
        "Drive principal response field."
      ],
      [
        "expiresAt",
        "JSON Body",
        "str",
        "Drive expiresAt response field."
      ]
    ],
    "errors": [
      [
        "Unauthorized",
        "401 Unauthorized",
        "Missing or expired Drive Bearer / Basic / SigV4 credentials."
      ],
      [
        "NoSuchBucket / NoSuchVersion",
        "404 Not Found",
        "Target bucket or versionId does not exist."
      ],
      [
        "ConflictPreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag mismatched due to concurrent edit; client saves local copy as .conflict-local."
      ]
    ],
    "cliExample": "magrathea sync pull team-files ~/Magrathea/team-files --on-demand\n# Direct REST call:\ncurl -X POST \"http://127.0.0.1:8080/sync/v1/auth/token\" -H \"Authorization: Bearer $DRIVE_TOKEN\"",
    "httpExample": "POST /sync/v1/auth/token HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DriveGetChanges",
    "service": "Magrathea Drive Sync API (:8080/sync/v1)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "GET",
    "uri": "/sync/v1/{Bucket}/changes?since={Cursor}&prefix={Prefix}&limit={Limit}",
    "status": "implemented-and-validated",
    "iam": "s3:ListBucket",
    "summary": "Polls ordered cross-protocol delta mutations (UPSERT, DELETE, MOVE, REWIND) committed since cursor across S3, SMB, WebDAV, Time Machine, and Drive.",
    "description": "Polls ordered cross-protocol delta mutations (UPSERT, DELETE, MOVE, REWIND) committed since cursor across S3, SMB, WebDAV, Time Machine, and Drive. Layered directly over the unified S3 storage core so every mutation is immediately visible across S3, WebDAV, SMB, and Time Machine.",
    "authNotes": "Authenticate with Bearer token (POST /sync/v1/auth/token), Protected Basic, or AWS SigV4.",
    "requestSyntax": "GET /sync/v1/{Bucket}/changes?since={Cursor}&prefix={Prefix}&limit={Limit} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_drv_...",
    "requestParams": [
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Conditional",
        "Target bucket and file key."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"bucket\": \"team-files\",\n  \"sinceCursor\": 40,\n  \"nextCursor\": 42,\n  \"events\": [\n    {\n      \"cursor\": 42,\n      \"op\": \"UPSERT\",\n      \"key\": \"notes.md\",\n      \"etag\": \"9e10...\"\n    }\n  ]\n}",
    "responseElements": [
      [
        "bucket",
        "JSON Body",
        "str",
        "Drive bucket response field."
      ],
      [
        "sinceCursor",
        "JSON Body",
        "int",
        "Drive sinceCursor response field."
      ],
      [
        "nextCursor",
        "JSON Body",
        "int",
        "Drive nextCursor response field."
      ],
      [
        "events",
        "JSON Body",
        "list",
        "Drive events response field."
      ]
    ],
    "errors": [
      [
        "Unauthorized",
        "401 Unauthorized",
        "Missing or expired Drive Bearer / Basic / SigV4 credentials."
      ],
      [
        "NoSuchBucket / NoSuchVersion",
        "404 Not Found",
        "Target bucket or versionId does not exist."
      ],
      [
        "ConflictPreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag mismatched due to concurrent edit; client saves local copy as .conflict-local."
      ]
    ],
    "cliExample": "magrathea sync pull team-files ~/Magrathea/team-files --on-demand\n# Direct REST call:\ncurl -X GET \"http://127.0.0.1:8080/sync/v1/team-files/changes\" \\\n  -H \"Authorization: Bearer $DRIVE_TOKEN\"",
    "httpExample": "GET /sync/v1/{Bucket}/changes?since={Cursor}&prefix={Prefix}&limit={Limit} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DriveStreamChanges",
    "service": "Magrathea Drive Sync API (:8080/sync/v1)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "GET",
    "uri": "/sync/v1/{Bucket}/stream?since={Cursor}&prefix={Prefix}",
    "status": "implemented-and-validated",
    "iam": "s3:ListBucket",
    "summary": "Opens a real-time Server-Sent Events (text/event-stream) push feed delivering cross-protocol mutations in < 1 second with 15 s heartbeats.",
    "description": "Opens a real-time Server-Sent Events (text/event-stream) push feed delivering cross-protocol mutations in < 1 second with 15 s heartbeats. Layered directly over the unified S3 storage core so every mutation is immediately visible across S3, WebDAV, SMB, and Time Machine.",
    "authNotes": "Authenticate with Bearer token (POST /sync/v1/auth/token), Protected Basic, or AWS SigV4.",
    "requestSyntax": "GET /sync/v1/{Bucket}/stream?since={Cursor}&prefix={Prefix} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_drv_...",
    "requestParams": [
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Conditional",
        "Target bucket and file key."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: text/event-stream\n\n{\n  \"event\": \"sync-delta\",\n  \"id\": \"42\",\n  \"data\": {\n    \"cursor\": 42,\n    \"op\": \"UPSERT\",\n    \"key\": \"notes.md\"\n  }\n}",
    "responseElements": [
      [
        "event",
        "JSON Body",
        "str",
        "Drive event response field."
      ],
      [
        "id",
        "JSON Body",
        "str",
        "Drive id response field."
      ],
      [
        "data",
        "JSON Body",
        "dict",
        "Drive data response field."
      ]
    ],
    "errors": [
      [
        "Unauthorized",
        "401 Unauthorized",
        "Missing or expired Drive Bearer / Basic / SigV4 credentials."
      ],
      [
        "NoSuchBucket / NoSuchVersion",
        "404 Not Found",
        "Target bucket or versionId does not exist."
      ],
      [
        "ConflictPreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag mismatched due to concurrent edit; client saves local copy as .conflict-local."
      ]
    ],
    "cliExample": "magrathea sync pull team-files ~/Magrathea/team-files --on-demand\n# Direct REST call:\ncurl -X GET \"http://127.0.0.1:8080/sync/v1/team-files/stream\" \\\n  -H \"Authorization: Bearer $DRIVE_TOKEN\"",
    "httpExample": "GET /sync/v1/{Bucket}/stream?since={Cursor}&prefix={Prefix} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DriveUploadFile",
    "service": "Magrathea Drive Sync API (:8080/sync/v1)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "PUT",
    "uri": "/sync/v1/{Bucket}/files/{Key+}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject",
    "summary": "Streams a file upload with automatic server-side multipart switching and If-Match / If-None-Match conflict protection (412 ConflictPreconditionFailed preserves offline edits as .conflict-local).",
    "description": "Streams a file upload with automatic server-side multipart switching and If-Match / If-None-Match conflict protection (412 ConflictPreconditionFailed preserves offline edits as .conflict-local). Layered directly over the unified S3 storage core so every mutation is immediately visible across S3, WebDAV, SMB, and Time Machine.",
    "authNotes": "Authenticate with Bearer token (POST /sync/v1/auth/token), Protected Basic, or AWS SigV4.",
    "requestSyntax": "PUT /sync/v1/{Bucket}/files/{Key+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_drv_...\nIf-Match: \"9e10...\"",
    "requestParams": [
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Conditional",
        "Target bucket and file key."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"bucket\": \"team-files\",\n  \"key\": \"notes.md\",\n  \"sizeBytes\": 4096,\n  \"etag\": \"9e10...\",\n  \"versionId\": \"v-0005\",\n  \"cursor\": 43\n}",
    "responseElements": [
      [
        "bucket",
        "JSON Body",
        "str",
        "Drive bucket response field."
      ],
      [
        "key",
        "JSON Body",
        "str",
        "Drive key response field."
      ],
      [
        "sizeBytes",
        "JSON Body",
        "int",
        "Drive sizeBytes response field."
      ],
      [
        "etag",
        "JSON Body",
        "str",
        "Drive etag response field."
      ],
      [
        "versionId",
        "JSON Body",
        "str",
        "Drive versionId response field."
      ],
      [
        "cursor",
        "JSON Body",
        "int",
        "Drive cursor response field."
      ]
    ],
    "errors": [
      [
        "Unauthorized",
        "401 Unauthorized",
        "Missing or expired Drive Bearer / Basic / SigV4 credentials."
      ],
      [
        "NoSuchBucket / NoSuchVersion",
        "404 Not Found",
        "Target bucket or versionId does not exist."
      ],
      [
        "ConflictPreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag mismatched due to concurrent edit; client saves local copy as .conflict-local."
      ]
    ],
    "cliExample": "magrathea sync pull team-files ~/Magrathea/team-files --on-demand\n# Direct REST call:\ncurl -X PUT \"http://127.0.0.1:8080/sync/v1/team-files/files/notes.md\" \\\n  -H \"Authorization: Bearer $DRIVE_TOKEN\"",
    "httpExample": "PUT /sync/v1/{Bucket}/files/{Key+} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DriveDownloadOrHydrateFile",
    "service": "Magrathea Drive Sync API (:8080/sync/v1)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "GET",
    "uri": "/sync/v1/{Bucket}/files/{Key+}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject",
    "summary": "Downloads a full file or hydrates a 0-byte Files On-Demand placeholder slice via standard Range: bytes=start-end (HTTP 206 Partial Content).",
    "description": "Downloads a full file or hydrates a 0-byte Files On-Demand placeholder slice via standard Range: bytes=start-end (HTTP 206 Partial Content). Layered directly over the unified S3 storage core so every mutation is immediately visible across S3, WebDAV, SMB, and Time Machine.",
    "authNotes": "Authenticate with Bearer token (POST /sync/v1/auth/token), Protected Basic, or AWS SigV4.",
    "requestSyntax": "GET /sync/v1/{Bucket}/files/{Key+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_drv_...",
    "requestParams": [
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Conditional",
        "Target bucket and file key."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK (or 206 Partial Content)\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "Unauthorized",
        "401 Unauthorized",
        "Missing or expired Drive Bearer / Basic / SigV4 credentials."
      ],
      [
        "NoSuchBucket / NoSuchVersion",
        "404 Not Found",
        "Target bucket or versionId does not exist."
      ],
      [
        "ConflictPreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag mismatched due to concurrent edit; client saves local copy as .conflict-local."
      ]
    ],
    "cliExample": "magrathea sync pull team-files ~/Magrathea/team-files --on-demand\n# Direct REST call:\ncurl -X GET \"http://127.0.0.1:8080/sync/v1/team-files/files/notes.md\" \\\n  -H \"Authorization: Bearer $DRIVE_TOKEN\"",
    "httpExample": "GET /sync/v1/{Bucket}/files/{Key+} HTTP/1.1\n\nHTTP/1.1 200 OK (or 206 Partial Content)"
  },
  {
    "name": "DriveHeadFile",
    "service": "Magrathea Drive Sync API (:8080/sync/v1)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "HEAD",
    "uri": "/sync/v1/{Bucket}/files/{Key+}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject",
    "summary": "Retrieves ETag, Content-Length, Last-Modified, and version metadata for 0-byte Files On-Demand placeholder creation without transferring payload bytes.",
    "description": "Retrieves ETag, Content-Length, Last-Modified, and version metadata for 0-byte Files On-Demand placeholder creation without transferring payload bytes. Layered directly over the unified S3 storage core so every mutation is immediately visible across S3, WebDAV, SMB, and Time Machine.",
    "authNotes": "Authenticate with Bearer token (POST /sync/v1/auth/token), Protected Basic, or AWS SigV4.",
    "requestSyntax": "HEAD /sync/v1/{Bucket}/files/{Key+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_drv_...",
    "requestParams": [
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Conditional",
        "Target bucket and file key."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "Unauthorized",
        "401 Unauthorized",
        "Missing or expired Drive Bearer / Basic / SigV4 credentials."
      ],
      [
        "NoSuchBucket / NoSuchVersion",
        "404 Not Found",
        "Target bucket or versionId does not exist."
      ],
      [
        "ConflictPreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag mismatched due to concurrent edit; client saves local copy as .conflict-local."
      ]
    ],
    "cliExample": "magrathea sync pull team-files ~/Magrathea/team-files --on-demand\n# Direct REST call:\ncurl -X HEAD \"http://127.0.0.1:8080/sync/v1/team-files/files/notes.md\" \\\n  -H \"Authorization: Bearer $DRIVE_TOKEN\"",
    "httpExample": "HEAD /sync/v1/{Bucket}/files/{Key+} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DriveDeleteFile",
    "service": "Magrathea Drive Sync API (:8080/sync/v1)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "DELETE",
    "uri": "/sync/v1/{Bucket}/files/{Key+}",
    "status": "implemented-and-validated",
    "iam": "s3:DeleteObject",
    "summary": "Deletes a file (inserting a recoverable Delete Marker on versioned buckets) and broadcasts a DELETE delta event.",
    "description": "Deletes a file (inserting a recoverable Delete Marker on versioned buckets) and broadcasts a DELETE delta event. Layered directly over the unified S3 storage core so every mutation is immediately visible across S3, WebDAV, SMB, and Time Machine.",
    "authNotes": "Authenticate with Bearer token (POST /sync/v1/auth/token), Protected Basic, or AWS SigV4.",
    "requestSyntax": "DELETE /sync/v1/{Bucket}/files/{Key+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_drv_...",
    "requestParams": [
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Conditional",
        "Target bucket and file key."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"bucket\": \"team-files\",\n  \"key\": \"notes.md\",\n  \"deleted\": true,\n  \"cursor\": 44\n}",
    "responseElements": [
      [
        "bucket",
        "JSON Body",
        "str",
        "Drive bucket response field."
      ],
      [
        "key",
        "JSON Body",
        "str",
        "Drive key response field."
      ],
      [
        "deleted",
        "JSON Body",
        "bool",
        "Drive deleted response field."
      ],
      [
        "cursor",
        "JSON Body",
        "int",
        "Drive cursor response field."
      ]
    ],
    "errors": [
      [
        "Unauthorized",
        "401 Unauthorized",
        "Missing or expired Drive Bearer / Basic / SigV4 credentials."
      ],
      [
        "NoSuchBucket / NoSuchVersion",
        "404 Not Found",
        "Target bucket or versionId does not exist."
      ],
      [
        "ConflictPreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag mismatched due to concurrent edit; client saves local copy as .conflict-local."
      ]
    ],
    "cliExample": "magrathea sync pull team-files ~/Magrathea/team-files --on-demand\n# Direct REST call:\ncurl -X DELETE \"http://127.0.0.1:8080/sync/v1/team-files/files/notes.md\" \\\n  -H \"Authorization: Bearer $DRIVE_TOKEN\"",
    "httpExample": "DELETE /sync/v1/{Bucket}/files/{Key+} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DriveMovePath",
    "service": "Magrathea Drive Sync API (:8080/sync/v1)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "POST",
    "uri": "/sync/v1/{Bucket}/move",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject + s3:PutObject + s3:DeleteObject",
    "summary": "Executes an O(1) zero-copy server-side file or recursive folder prefix rename/move and broadcasts MOVE delta events.",
    "description": "Executes an O(1) zero-copy server-side file or recursive folder prefix rename/move and broadcasts MOVE delta events. Layered directly over the unified S3 storage core so every mutation is immediately visible across S3, WebDAV, SMB, and Time Machine.",
    "authNotes": "Authenticate with Bearer token (POST /sync/v1/auth/token), Protected Basic, or AWS SigV4.",
    "requestSyntax": "POST /sync/v1/{Bucket}/move HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_drv_...\nContent-Type: application/json\nContent-Length: 62\n\n{\n  \"sourceKey\": \"drafts/\",\n  \"destinationKey\": \"published/\"\n}",
    "requestParams": [
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Conditional",
        "Target bucket and file key."
      ]
    ],
    "requestBody": [
      [
        "sourceKey",
        "str",
        "Yes",
        "Drive sourceKey parameter."
      ],
      [
        "destinationKey",
        "str",
        "Yes",
        "Drive destinationKey parameter."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"movedCount\": 12,\n  \"cursor\": 45\n}",
    "responseElements": [
      [
        "movedCount",
        "JSON Body",
        "int",
        "Drive movedCount response field."
      ],
      [
        "cursor",
        "JSON Body",
        "int",
        "Drive cursor response field."
      ]
    ],
    "errors": [
      [
        "Unauthorized",
        "401 Unauthorized",
        "Missing or expired Drive Bearer / Basic / SigV4 credentials."
      ],
      [
        "NoSuchBucket / NoSuchVersion",
        "404 Not Found",
        "Target bucket or versionId does not exist."
      ],
      [
        "ConflictPreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag mismatched due to concurrent edit; client saves local copy as .conflict-local."
      ]
    ],
    "cliExample": "magrathea sync pull team-files ~/Magrathea/team-files --on-demand\n# Direct REST call:\ncurl -X POST \"http://127.0.0.1:8080/sync/v1/team-files/move\" -H \"Authorization: Bearer $DRIVE_TOKEN\"",
    "httpExample": "POST /sync/v1/{Bucket}/move HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DriveListFileVersions",
    "service": "Magrathea Drive Sync API (:8080/sync/v1)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "GET",
    "uri": "/sync/v1/{Bucket}/versions/{Key+}",
    "status": "implemented-and-validated",
    "iam": "s3:ListBucketVersions",
    "summary": "Lists chronological version timeline entries for a file to power 1-click desktop/CLI version rewind.",
    "description": "Lists chronological version timeline entries for a file to power 1-click desktop/CLI version rewind. Layered directly over the unified S3 storage core so every mutation is immediately visible across S3, WebDAV, SMB, and Time Machine.",
    "authNotes": "Authenticate with Bearer token (POST /sync/v1/auth/token), Protected Basic, or AWS SigV4.",
    "requestSyntax": "GET /sync/v1/{Bucket}/versions/{Key+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_drv_...",
    "requestParams": [
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Conditional",
        "Target bucket and file key."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"bucket\": \"team-files\",\n  \"key\": \"notes.md\",\n  \"versions\": [\n    {\n      \"versionId\": \"v-0005\",\n      \"isLatest\": true,\n      \"sizeBytes\": 4096\n    }\n  ]\n}",
    "responseElements": [
      [
        "bucket",
        "JSON Body",
        "str",
        "Drive bucket response field."
      ],
      [
        "key",
        "JSON Body",
        "str",
        "Drive key response field."
      ],
      [
        "versions",
        "JSON Body",
        "list",
        "Drive versions response field."
      ]
    ],
    "errors": [
      [
        "Unauthorized",
        "401 Unauthorized",
        "Missing or expired Drive Bearer / Basic / SigV4 credentials."
      ],
      [
        "NoSuchBucket / NoSuchVersion",
        "404 Not Found",
        "Target bucket or versionId does not exist."
      ],
      [
        "ConflictPreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag mismatched due to concurrent edit; client saves local copy as .conflict-local."
      ]
    ],
    "cliExample": "magrathea sync pull team-files ~/Magrathea/team-files --on-demand\n# Direct REST call:\ncurl -X GET \"http://127.0.0.1:8080/sync/v1/team-files/versions/notes.md\" \\\n  -H \"Authorization: Bearer $DRIVE_TOKEN\"",
    "httpExample": "GET /sync/v1/{Bucket}/versions/{Key+} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "DriveRewindFileVersion",
    "service": "Magrathea Drive Sync API (:8080/sync/v1)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "POST",
    "uri": "/sync/v1/{Bucket}/rewind/{Key+}?versionId={VersionId}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObjectVersion + s3:PutObject",
    "summary": "Restores a historical versionId as the new current live version in 1 click without client re-upload and emits a REWIND delta cursor.",
    "description": "Restores a historical versionId as the new current live version in 1 click without client re-upload and emits a REWIND delta cursor. Layered directly over the unified S3 storage core so every mutation is immediately visible across S3, WebDAV, SMB, and Time Machine.",
    "authNotes": "Authenticate with Bearer token (POST /sync/v1/auth/token), Protected Basic, or AWS SigV4.",
    "requestSyntax": "POST /sync/v1/{Bucket}/rewind/{Key+}?versionId={VersionId} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_drv_...",
    "requestParams": [
      [
        "Bucket / Key+",
        "URI Path",
        "string",
        "Conditional",
        "Target bucket and file key."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"bucket\": \"team-files\",\n  \"key\": \"notes.md\",\n  \"restoredFromVersionId\": \"v-0004\",\n  \"newVersionId\": \"v-0006\",\n  \"cursor\": 46\n}",
    "responseElements": [
      [
        "bucket",
        "JSON Body",
        "str",
        "Drive bucket response field."
      ],
      [
        "key",
        "JSON Body",
        "str",
        "Drive key response field."
      ],
      [
        "restoredFromVersionId",
        "JSON Body",
        "str",
        "Drive restoredFromVersionId response field."
      ],
      [
        "newVersionId",
        "JSON Body",
        "str",
        "Drive newVersionId response field."
      ],
      [
        "cursor",
        "JSON Body",
        "int",
        "Drive cursor response field."
      ]
    ],
    "errors": [
      [
        "Unauthorized",
        "401 Unauthorized",
        "Missing or expired Drive Bearer / Basic / SigV4 credentials."
      ],
      [
        "NoSuchBucket / NoSuchVersion",
        "404 Not Found",
        "Target bucket or versionId does not exist."
      ],
      [
        "ConflictPreconditionFailed",
        "412 Precondition Failed",
        "If-Match ETag mismatched due to concurrent edit; client saves local copy as .conflict-local."
      ]
    ],
    "cliExample": "magrathea sync pull team-files ~/Magrathea/team-files --on-demand\n# Direct REST call:\ncurl -X POST \"http://127.0.0.1:8080/sync/v1/team-files/rewind/notes.md\" \\\n  -H \"Authorization: Bearer $DRIVE_TOKEN\"",
    "httpExample": "POST /sync/v1/{Bucket}/rewind/{Key+}?versionId={VersionId} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "WebDavOptions",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "OPTIONS",
    "uri": "/webdav/{Bucket}/{Path*}",
    "status": "implemented-and-validated",
    "iam": "Authenticated Basic or SPNEGO Kerberos",
    "summary": "Advertises DAV: 1, 2 compliance and supported RFC 4918 methods for macOS Finder, Windows Explorer, and Linux davfs2.",
    "description": "Advertises DAV: 1, 2 compliance and supported RFC 4918 methods for macOS Finder, Windows Explorer, and Linux davfs2.",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "OPTIONS /webdav/{Bucket}/{Path*} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nDAV: 1, 2\nAllow: OPTIONS, GET, HEAD, PUT, DELETE, MKCOL, COPY, MOVE, PROPFIND, PROPPATCH, LOCK, UNLOCK",
    "responseElements": [
      [
        "DAV",
        "Header",
        "string",
        "DAV: 1, 2"
      ],
      [
        "Allow",
        "Header",
        "string",
        "Allow: OPTIONS, GET, HEAD, PUT, DELETE, MKCOL, COPY, MOVE, PROPFIND, PROPPATCH, LOCK, UNLOCK"
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X OPTIONS \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "OPTIONS /webdav/{Bucket}/{Path*} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "WebDavPropfind",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "PROPFIND",
    "uri": "/webdav/{Bucket}/{Path*}",
    "status": "implemented-and-validated",
    "iam": "s3:ListBucket / s3:GetObject",
    "summary": "Enumerates collection hierarchy and live/dead WebDAV properties (Depth: 0, 1, or infinity) as 207 Multi-Status XML.",
    "description": "Enumerates collection hierarchy and live/dead WebDAV properties (Depth: 0, 1, or infinity) as 207 Multi-Status XML.",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "PROPFIND /webdav/{Bucket}/{Path*} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 207 Multi-Status\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X PROPFIND \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "PROPFIND /webdav/{Bucket}/{Path*} HTTP/1.1\n\nHTTP/1.1 207 Multi-Status"
  },
  {
    "name": "WebDavProppatch",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "PROPPATCH",
    "uri": "/webdav/{Bucket}/{Key+}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject",
    "summary": "Sets or removes custom dead XML properties on an object, persisting them 1:1 as S3 x-amz-meta-* user metadata.",
    "description": "Sets or removes custom dead XML properties on an object, persisting them 1:1 as S3 x-amz-meta-* user metadata.",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "PROPPATCH /webdav/{Bucket}/{Key+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 207 Multi-Status\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X PROPPATCH \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "PROPPATCH /webdav/{Bucket}/{Key+} HTTP/1.1\n\nHTTP/1.1 207 Multi-Status"
  },
  {
    "name": "WebDavMkcol",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "MKCOL",
    "uri": "/webdav/{Bucket}/{FolderPath}/",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject (or s3:CreateBucket at root)",
    "summary": "Creates a directory collection marker (or top-level bucket) immediately visible across S3, SMB, and Drive.",
    "description": "Creates a directory collection marker (or top-level bucket) immediately visible across S3, SMB, and Drive.",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "MKCOL /webdav/{Bucket}/{FolderPath}/ HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 201 Created\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X MKCOL \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "MKCOL /webdav/{Bucket}/{FolderPath}/ HTTP/1.1\n\nHTTP/1.1 201 Created"
  },
  {
    "name": "WebDavGet",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "GET",
    "uri": "/webdav/{Bucket}/{Key+}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject",
    "summary": "Streams an object or targeted HTTP 206 byte range to WebDAV OS network mounts.",
    "description": "Streams an object or targeted HTTP 206 byte range to WebDAV OS network mounts.",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "GET /webdav/{Bucket}/{Key+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK (or 206 Partial Content)\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nAccept-Ranges: bytes\nETag: \"9e10...\"",
    "responseElements": [
      [
        "Accept-Ranges",
        "Header",
        "string",
        "Accept-Ranges: bytes"
      ],
      [
        "ETag",
        "Header",
        "string",
        "ETag: \"9e10...\""
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X GET \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "GET /webdav/{Bucket}/{Key+} HTTP/1.1\n\nHTTP/1.1 200 OK (or 206 Partial Content)"
  },
  {
    "name": "WebDavHead",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "HEAD",
    "uri": "/webdav/{Bucket}/{Key+}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject",
    "summary": "Returns Content-Length, ETag, Content-Type, and Last-Modified without payload transfer.",
    "description": "Returns Content-Length, ETag, Content-Type, and Last-Modified without payload transfer.",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "HEAD /webdav/{Bucket}/{Key+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nETag: \"9e10...\"",
    "responseElements": [
      [
        "ETag",
        "Header",
        "string",
        "ETag: \"9e10...\""
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X HEAD \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "HEAD /webdav/{Bucket}/{Key+} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "WebDavPut",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "PUT",
    "uri": "/webdav/{Bucket}/{Key+}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject",
    "summary": "Streams single-file or chunked unknown-length uploads, automatically switching to internal S3 Multipart Upload above the configured threshold while enforcing cooperative If: (<opaquelocktoken:...>) and read-only WORM checks.",
    "description": "Streams single-file or chunked unknown-length uploads, automatically switching to internal S3 Multipart Upload above the configured threshold while enforcing cooperative If: (<opaquelocktoken:...>) and read-only WORM checks.",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "PUT /webdav/{Bucket}/{Key+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 201 Created (or 204 No Content on overwrite)\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nETag: \"9e10...\"",
    "responseElements": [
      [
        "ETag",
        "Header",
        "string",
        "ETag: \"9e10...\""
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X PUT \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "PUT /webdav/{Bucket}/{Key+} HTTP/1.1\n\nHTTP/1.1 201 Created (or 204 No Content on overwrite)"
  },
  {
    "name": "WebDavDelete",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "DELETE",
    "uri": "/webdav/{Bucket}/{Path+}",
    "status": "implemented-and-validated",
    "iam": "s3:DeleteObject",
    "summary": "Deletes a file or recursive folder collection, failing closed with 423 Locked if protected by an active cooperative lease or regulatory S3 WORM LegalHold/Retention.",
    "description": "Deletes a file or recursive folder collection, failing closed with 423 Locked if protected by an active cooperative lease or regulatory S3 WORM LegalHold/Retention.",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "DELETE /webdav/{Bucket}/{Path+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X DELETE \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "DELETE /webdav/{Bucket}/{Path+} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "WebDavCopy",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "COPY",
    "uri": "/webdav/{Bucket}/{SourcePath+}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject + s3:PutObject",
    "summary": "Copies a file or recursive collection server-side to the Destination header URI respecting Overwrite: T|F.",
    "description": "Copies a file or recursive collection server-side to the Destination header URI respecting Overwrite: T|F.",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "COPY /webdav/{Bucket}/{SourcePath+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 201 Created (or 204 No Content)\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X COPY \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "COPY /webdav/{Bucket}/{SourcePath+} HTTP/1.1\n\nHTTP/1.1 201 Created (or 204 No Content)"
  },
  {
    "name": "WebDavMove",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "MOVE",
    "uri": "/webdav/{Bucket}/{SourcePath+}",
    "status": "implemented-and-validated",
    "iam": "s3:GetObject + s3:PutObject + s3:DeleteObject",
    "summary": "Executes zero-copy server-side file or recursive folder collection rename/move to Destination.",
    "description": "Executes zero-copy server-side file or recursive folder collection rename/move to Destination.",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "MOVE /webdav/{Bucket}/{SourcePath+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 201 Created (or 204 No Content)\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X MOVE \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "MOVE /webdav/{Bucket}/{SourcePath+} HTTP/1.1\n\nHTTP/1.1 201 Created (or 204 No Content)"
  },
  {
    "name": "WebDavLock",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "LOCK",
    "uri": "/webdav/{Bucket}/{Path+}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject",
    "summary": "Acquires or refreshes a bounded-TTL cooperative exclusive write lease (opaquelocktoken:<uuid> in x-amz-meta-magrathea-lock-*) after checking regulatory S3 WORM LegalHold and Retention read-only first (never invoking PutObjectLegalHold).",
    "description": "Acquires or refreshes a bounded-TTL cooperative exclusive write lease (opaquelocktoken:<uuid> in x-amz-meta-magrathea-lock-*) after checking regulatory S3 WORM LegalHold and Retention read-only first (never invoking PutObjectLegalHold).",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "LOCK /webdav/{Bucket}/{Path+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nLock-Token: <opaquelocktoken:550e8400-e29b-41d4-a716-446655440000>",
    "responseElements": [
      [
        "Lock-Token",
        "Header",
        "string",
        "Lock-Token: <opaquelocktoken:550e8400-e29b-41d4-a716-446655440000>"
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X LOCK \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "LOCK /webdav/{Bucket}/{Path+} HTTP/1.1\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "WebDavUnlock",
    "service": "WebDAV RFC 4918 (:8080/webdav)",
    "group": "drive-webdav",
    "groupTitle": "11.11 Magrathea Drive (/sync/v1) & WebDAV RFC 4918 (/webdav)",
    "method": "UNLOCK",
    "uri": "/webdav/{Bucket}/{Path+}",
    "status": "implemented-and-validated",
    "iam": "s3:PutObject",
    "summary": "Releases the matching cooperative Lock-Token lease in x-amz-meta-magrathea-lock-* without ever modifying or clearing regulatory S3 WORM LegalHold or Retention.",
    "description": "Releases the matching cooperative Lock-Token lease in x-amz-meta-magrathea-lock-* without ever modifying or clearing regulatory S3 WORM LegalHold or Retention.",
    "authNotes": "Supports TLS-protected HTTP Basic (human Username:Password or AccessKey:SecretKey) and Kerberos v5 / SPNEGO (Authorization: Negotiate).",
    "requestSyntax": "UNLOCK /webdav/{Bucket}/{Path+} HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Basic <base64-credentials> | Negotiate <spnego-token>\nDepth: 1",
    "requestParams": [
      [
        "Bucket / Path",
        "URI Path",
        "string",
        "Yes",
        "Target bucket and WebDAV path."
      ],
      [
        "Depth",
        "Header",
        "0 | 1 | infinity",
        "Optional",
        "Recursion depth for PROPFIND, COPY, MOVE, and LOCK."
      ],
      [
        "Destination / Overwrite",
        "Header",
        "URI / T|F",
        "Conditional",
        "Target path and overwrite guard for COPY and MOVE."
      ],
      [
        "Lock-Token / If",
        "Header",
        "<opaquelocktoken:uuid>",
        "Conditional",
        "Cooperative lease token for PUT, DELETE, MOVE, and UNLOCK."
      ]
    ],
    "requestBody": [
      [
        "<DAV XML or Binary Stream>",
        "application/xml | bytes",
        "Conditional",
        "RFC 4918 propfind/proppatch/lockinfo XML or PUT payload stream."
      ]
    ],
    "responseSyntax": "HTTP/1.1 204 No Content\nx-amz-request-id: 7F4A9C12B80E4D11\nx-amz-id-2: magrathea-node-a/storage-engine\nDate: Wed, 30 Dec 2026 12:00:00 GMT",
    "responseElements": [],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Basic / SPNEGO credentials (emits WWW-Authenticate: Basic, Negotiate)."
      ],
      [
        "412 Precondition Failed",
        "412 Precondition Failed",
        "Overwrite: F specified when Destination already exists."
      ],
      [
        "423 Locked",
        "423 Locked",
        "Resource is held by another cooperative lock token OR frozen by regulatory S3 WORM LegalHold / Retention."
      ]
    ],
    "cliExample": "curl -X UNLOCK \"http://127.0.0.1:8080/webdav/team-files/\" -u \"mario:$PASSWORD\"",
    "httpExample": "UNLOCK /webdav/{Bucket}/{Path+} HTTP/1.1\n\nHTTP/1.1 204 No Content"
  },
  {
    "name": "AssumeRoleWithWebIdentity",
    "service": "STS Identity Federation (:8080/sts)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "POST",
    "uri": "/sts?Action=AssumeRoleWithWebIdentity&Version=2011-06-15",
    "status": "implemented-and-validated",
    "iam": "Valid signed OIDC JWT (RS256/ES256) or SPNEGO Kerberos ticket",
    "summary": "Exchanges an external or built-in OIDC Web Identity JWT (or Kerberos Negotiate ticket) for temporary STS ASIA... credentials (AccessKeyId, SecretAccessKey, SessionToken, Expiration).",
    "description": "Exchanges an external or built-in OIDC Web Identity JWT (or Kerberos Negotiate ticket) for temporary STS ASIA... credentials (AccessKeyId, SecretAccessKey, SessionToken, Expiration).",
    "authNotes": "Isolated listener on :8080. Requires Valid signed OIDC JWT (RS256/ES256) or SPNEGO Kerberos ticket.",
    "requestSyntax": "POST /sts?Action=AssumeRoleWithWebIdentity&Version=2011-06-15 HTTP/1.1\nHost: 127.0.0.1:8080\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: Valid signed OIDC JWT (RS256/ES256) or SPNEGO Kerberos ticket."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"AssumeRoleWithWebIdentityResponse\": {\n    \"Credentials\": {\n      \"AccessKeyId\": \"ASIASTS00001\",\n      \"Expiration\": \"2026-12-30T13:00:00Z\"\n    }\n  }\n}",
    "responseElements": [
      [
        "AssumeRoleWithWebIdentityResponse",
        "JSON Body",
        "dict",
        "Returned AssumeRoleWithWebIdentityResponse field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X POST \"http://127.0.0.1:8080/sts\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "POST /sts?Action=AssumeRoleWithWebIdentity&Version=2011-06-15 HTTP/1.1\nHost: 127.0.0.1:8080\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetHealth",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/health",
    "status": "implemented-and-validated",
    "iam": "Public orchestration probe",
    "summary": "Returns overall Admin API health and component readiness metadata.",
    "description": "Returns overall Admin API health and component readiness metadata.",
    "authNotes": "Isolated listener on :8081. Requires Public orchestration probe.",
    "requestSyntax": "GET /admin/health HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: Public orchestration probe."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"status\": \"UP\"\n}",
    "responseElements": [
      [
        "status",
        "JSON Body",
        "str",
        "Returned status field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/health\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/health HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetLiveness",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/live",
    "status": "implemented-and-validated",
    "iam": "Public orchestration probe",
    "summary": "Kubernetes/container liveness probe confirming the reactive event loop is responsive.",
    "description": "Kubernetes/container liveness probe confirming the reactive event loop is responsive.",
    "authNotes": "Isolated listener on :8081. Requires Public orchestration probe.",
    "requestSyntax": "GET /admin/live HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: Public orchestration probe."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"status\": \"LIVE\"\n}",
    "responseElements": [
      [
        "status",
        "JSON Body",
        "str",
        "Returned status field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/live\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/live HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetReadiness",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/ready",
    "status": "implemented-and-validated",
    "iam": "Public orchestration probe",
    "summary": "Readiness probe verifying storage-engine catalogs, disk sets, and required maintenance-calendar freshness (503 Service Unavailable when degraded).",
    "description": "Readiness probe verifying storage-engine catalogs, disk sets, and required maintenance-calendar freshness (503 Service Unavailable when degraded).",
    "authNotes": "Isolated listener on :8081. Requires Public orchestration probe.",
    "requestSyntax": "GET /admin/ready HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: Public orchestration probe."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"status\": \"READY\"\n}",
    "responseElements": [
      [
        "status",
        "JSON Body",
        "str",
        "Returned status field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/ready\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/ready HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetBackendStatus",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/backend-status",
    "status": "implemented-and-validated",
    "iam": "Bearer mgt_adm_* (admin:read) or OAuth2 JWT",
    "summary": "Reports active storage backend profile, YAML catalog counts, active protocol listeners, and node posture.",
    "description": "Reports active storage backend profile, YAML catalog counts, active protocol listeners, and node posture.",
    "authNotes": "Isolated listener on :8081. Requires Bearer mgt_adm_* (admin:read) or OAuth2 JWT.",
    "requestSyntax": "GET /admin/backend-status HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: Bearer mgt_adm_* (admin:read) or OAuth2 JWT."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"backend\": \"storage-engine\",\n  \"ready\": true\n}",
    "responseElements": [
      [
        "backend",
        "JSON Body",
        "str",
        "Returned backend field."
      ],
      [
        "ready",
        "JSON Body",
        "bool",
        "Returned ready field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/backend-status\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/backend-status HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminListStoragePolicies",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/storage-policies",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Lists all loaded standalone YAML storage pipelines with their 4-stage parameters, canonical SHA-256 parameterHash, canonicalParameterDescriptor, and interchangeableStorageClasses.",
    "description": "Lists all loaded standalone YAML storage pipelines with their 4-stage parameters, canonical SHA-256 parameterHash, canonicalParameterDescriptor, and interchangeableStorageClasses.",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/storage-policies HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"items\": [\n    {\n      \"policyId\": \"minio-standard\",\n      \"storageClassId\": \"STANDARD\",\n      \"parameterHash\": \"sha256:...\",\n      \"interchangeableStorageClasses\": [\n        \"STANDARD\"\n      ]\n    }\n  ]\n}",
    "responseElements": [
      [
        "items",
        "JSON Body",
        "list",
        "Returned items field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/storage-policies\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/storage-policies HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetStoragePolicy",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/storage-policies/{id}",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Inspects a single YAML storage policy by policyId or storageClassId, including full stage settings, parameterHash, and interchangeable Storage Classes.",
    "description": "Inspects a single YAML storage policy by policyId or storageClassId, including full stage settings, parameterHash, and interchangeable Storage Classes.",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/storage-policies/{id} HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"policyId\": \"paranoid-post-quantum\",\n  \"storageClassId\": \"PARANOID_MODE\",\n  \"parameterHash\": \"sha256:...\"\n}",
    "responseElements": [
      [
        "policyId",
        "JSON Body",
        "str",
        "Returned policyId field."
      ],
      [
        "storageClassId",
        "JSON Body",
        "str",
        "Returned storageClassId field."
      ],
      [
        "parameterHash",
        "JSON Body",
        "str",
        "Returned parameterHash field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/storage-policies/minio-standard\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/storage-policies/{id} HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminValidateStoragePolicy",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "POST",
    "uri": "/admin/storage-policies/validate",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Performs a non-persistent fail-closed dry-run validation of a proposed Storage Policy (verifying EC geometry, replication exclusivity, Post-Quantum-only PARANOID_MODE, and computing its canonical parameterHash + existing interchangeable classes).",
    "description": "Performs a non-persistent fail-closed dry-run validation of a proposed Storage Policy (verifying EC geometry, replication exclusivity, Post-Quantum-only PARANOID_MODE, and computing its canonical parameterHash + existing interchangeable classes).",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "POST /admin/storage-policies/validate HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...\nContent-Type: application/json\nContent-Length: 215\n\n{\n  \"storageClassId\": \"CUSTOM_ARCHIVE\",\n  \"compression\": {\n    \"enabled\": true,\n    \"algorithm\": \"ZSTD\",\n    \"level\": 3\n  },\n  \"erasureCoding\": {\n    \"enabled\": true,\n    \"dataBlocks\": 4,\n    \"parityBlocks\": 2\n  }\n}",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [
      [
        "storageClassId",
        "str",
        "Yes",
        "Request field storageClassId."
      ],
      [
        "compression",
        "dict",
        "Yes",
        "Request field compression."
      ],
      [
        "erasureCoding",
        "dict",
        "Yes",
        "Request field erasureCoding."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"valid\": true,\n  \"parameterHash\": \"sha256:...\",\n  \"interchangeableStorageClasses\": [\n    \"ZSTD_ARCHIVE\"\n  ]\n}",
    "responseElements": [
      [
        "valid",
        "JSON Body",
        "bool",
        "Returned valid field."
      ],
      [
        "parameterHash",
        "JSON Body",
        "str",
        "Returned parameterHash field."
      ],
      [
        "interchangeableStorageClasses",
        "JSON Body",
        "list",
        "Returned interchangeableStorageClasses field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X POST \"http://127.0.0.1:8081/admin/storage-policies/validate\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"storageClassId\": \"CUSTOM_ARCHIVE\",\n  \"compression\": {\n    \"enabled\": true,\n    \"algorithm\": \"ZSTD\",\n    \"level\": 3\n  },\n  \"erasureCoding\": {\n    \"enabled\": true,\n    \"dataBlocks\": 4,\n    \"parityBlocks\": 2\n  }\n}'",
    "httpExample": "POST /admin/storage-policies/validate HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminListStorageDevices",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/storage-devices",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Lists all configured physical/logical storage devices from storage-devices.yaml with live capacity and health status.",
    "description": "Lists all configured physical/logical storage devices from storage-devices.yaml with live capacity and health status.",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/storage-devices HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"items\": [\n    {\n      \"deviceId\": \"disk-0\",\n      \"health\": \"HEALTHY\"\n    }\n  ]\n}",
    "responseElements": [
      [
        "items",
        "JSON Body",
        "list",
        "Returned items field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/storage-devices\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/storage-devices HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetStorageDevice",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/storage-devices/{id}",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Returns detailed mount, capacity, and health status for a single storage device.",
    "description": "Returns detailed mount, capacity, and health status for a single storage device.",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/storage-devices/{id} HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"deviceId\": \"disk-0\",\n  \"health\": \"HEALTHY\"\n}",
    "responseElements": [
      [
        "deviceId",
        "JSON Body",
        "str",
        "Returned deviceId field."
      ],
      [
        "health",
        "JSON Body",
        "str",
        "Returned health field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/storage-devices/minio-standard\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/storage-devices/{id} HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminListDiskSets",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/disk-sets",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Lists failure-domain disk sets configured in disk-sets.yaml.",
    "description": "Lists failure-domain disk sets configured in disk-sets.yaml.",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/disk-sets HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"items\": [\n    {\n      \"diskSetId\": \"default-set\"\n    }\n  ]\n}",
    "responseElements": [
      [
        "items",
        "JSON Body",
        "list",
        "Returned items field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/disk-sets\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/disk-sets HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetDiskSet",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/disk-sets/{id}",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Returns member devices and redundancy placement topology for a single disk set.",
    "description": "Returns member devices and redundancy placement topology for a single disk set.",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/disk-sets/{id} HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"diskSetId\": \"default-set\"\n}",
    "responseElements": [
      [
        "diskSetId",
        "JSON Body",
        "str",
        "Returned diskSetId field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/disk-sets/minio-standard\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/disk-sets/{id} HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetBucketCapacity",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/buckets/{bucket}/capacity",
    "status": "implemented-and-validated",
    "iam": "admin:read or bucket:manage",
    "summary": "Returns reference-derived committed byte usage, configured quota cap, and quota-rejection counters for a bucket.",
    "description": "Returns reference-derived committed byte usage, configured quota cap, and quota-rejection counters for a bucket.",
    "authNotes": "Isolated listener on :8081. Requires admin:read or bucket:manage.",
    "requestSyntax": "GET /admin/buckets/{bucket}/capacity HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read or bucket:manage."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"bucket\": \"team-files\",\n  \"usedBytes\": 10485760,\n  \"quotaBytes\": 268435456000\n}",
    "responseElements": [
      [
        "bucket",
        "JSON Body",
        "str",
        "Returned bucket field."
      ],
      [
        "usedBytes",
        "JSON Body",
        "int",
        "Returned usedBytes field."
      ],
      [
        "quotaBytes",
        "JSON Body",
        "int",
        "Returned quotaBytes field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/buckets/team-files/capacity\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/buckets/{bucket}/capacity HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminConfigureBucketQuota",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "PUT",
    "uri": "/admin/buckets/{bucket}/quota",
    "status": "implemented-and-validated",
    "iam": "bucket:manage or admin:write",
    "summary": "Sets or updates the hard logical byte quota ceiling for a bucket (0 disables the cap).",
    "description": "Sets or updates the hard logical byte quota ceiling for a bucket (0 disables the cap).",
    "authNotes": "Isolated listener on :8081. Requires bucket:manage or admin:write.",
    "requestSyntax": "PUT /admin/buckets/{bucket}/quota HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...\nContent-Type: application/json\nContent-Length: 32\n\n{\n  \"quotaBytes\": 268435456000\n}",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: bucket:manage or admin:write."
      ]
    ],
    "requestBody": [
      [
        "quotaBytes",
        "int",
        "Yes",
        "Request field quotaBytes."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"bucket\": \"team-files\",\n  \"quotaBytes\": 268435456000\n}",
    "responseElements": [
      [
        "bucket",
        "JSON Body",
        "str",
        "Returned bucket field."
      ],
      [
        "quotaBytes",
        "JSON Body",
        "int",
        "Returned quotaBytes field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X PUT \"http://127.0.0.1:8081/admin/buckets/team-files/quota\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\"quotaBytes\": 268435456000}'",
    "httpExample": "PUT /admin/buckets/{bucket}/quota HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetOperationalReport",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/reports/{reportType}",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Returns sanitized operational telemetry for reportType in {scrub, garbage-collection, recovery, audit, metrics, traces} (or truthful 503 when an optional diagnostic provider is disabled).",
    "description": "Returns sanitized operational telemetry for reportType in {scrub, garbage-collection, recovery, audit, metrics, traces} (or truthful 503 when an optional diagnostic provider is disabled).",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/reports/{reportType} HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"report\": \"scrub\",\n  \"status\": \"HEALTHY\"\n}",
    "responseElements": [
      [
        "report",
        "JSON Body",
        "str",
        "Returned report field."
      ],
      [
        "status",
        "JSON Body",
        "str",
        "Returned status field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/reports/scrub\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/reports/{reportType} HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetS3KeyStatus",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/security/s3-keys",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Returns active local S3 encryption key-ring generation ID and retained historical decryption key count (never exposing key material).",
    "description": "Returns active local S3 encryption key-ring generation ID and retained historical decryption key count (never exposing key material).",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/security/s3-keys HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"activeKeyId\": \"s3-kek-gen-2\",\n  \"retainedGenerations\": 2\n}",
    "responseElements": [
      [
        "activeKeyId",
        "JSON Body",
        "str",
        "Returned activeKeyId field."
      ],
      [
        "retainedGenerations",
        "JSON Body",
        "int",
        "Returned retainedGenerations field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/security/s3-keys\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/security/s3-keys HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminRotateS3Key",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "POST",
    "uri": "/admin/security/s3-keys/rotate",
    "status": "implemented-and-validated",
    "iam": "admin:write",
    "summary": "Performs additive online local S3 key-ring rotation: promotes a fresh AES-256-GCM KEK generation for new writes while retaining all prior generations for seamless historical decryption.",
    "description": "Performs additive online local S3 key-ring rotation: promotes a fresh AES-256-GCM KEK generation for new writes while retaining all prior generations for seamless historical decryption.",
    "authNotes": "Isolated listener on :8081. Requires admin:write.",
    "requestSyntax": "POST /admin/security/s3-keys/rotate HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:write."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"activeKeyId\": \"s3-kek-gen-3\",\n  \"retainedGenerations\": 3\n}",
    "responseElements": [
      [
        "activeKeyId",
        "JSON Body",
        "str",
        "Returned activeKeyId field."
      ],
      [
        "retainedGenerations",
        "JSON Body",
        "int",
        "Returned retainedGenerations field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X POST \"http://127.0.0.1:8081/admin/security/s3-keys/rotate\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "POST /admin/security/s3-keys/rotate HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminListAccessKeys",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/security/access-keys",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Lists technical AKIA... S3 access keys, principals, revocation flags, and bucket grant rules (omitting secret keys).",
    "description": "Lists technical AKIA... S3 access keys, principals, revocation flags, and bucket grant rules (omitting secret keys).",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/security/access-keys HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"items\": [\n    {\n      \"accessKey\": \"AKIABACKUP01\",\n      \"principal\": \"restic-agent\",\n      \"revoked\": false\n    }\n  ]\n}",
    "responseElements": [
      [
        "items",
        "JSON Body",
        "list",
        "Returned items field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/security/access-keys\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/security/access-keys HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminCreateAccessKey",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "POST",
    "uri": "/admin/security/access-keys",
    "status": "implemented-and-validated",
    "iam": "admin:write",
    "summary": "Generates a new technical AKIA... access key and one-time secret key scoped to explicit bucket/prefix grants.",
    "description": "Generates a new technical AKIA... access key and one-time secret key scoped to explicit bucket/prefix grants.",
    "authNotes": "Isolated listener on :8081. Requires admin:write.",
    "requestSyntax": "POST /admin/security/access-keys HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...\nContent-Type: application/json\nContent-Length: 154\n\n{\n  \"principal\": \"restic-agent\",\n  \"grants\": [\n    {\n      \"bucket\": \"macbook-backup\",\n      \"keyPrefix\": \"\",\n      \"permission\": \"READ_WRITE\"\n    }\n  ]\n}",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:write."
      ]
    ],
    "requestBody": [
      [
        "principal",
        "str",
        "Yes",
        "Request field principal."
      ],
      [
        "grants",
        "list",
        "Yes",
        "Request field grants."
      ]
    ],
    "responseSyntax": "HTTP/1.1 201 Created\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"accessKey\": \"AKIABACKUP01\",\n  \"secretKey\": \"<shown-once>\",\n  \"principal\": \"restic-agent\"\n}",
    "responseElements": [
      [
        "accessKey",
        "JSON Body",
        "str",
        "Returned accessKey field."
      ],
      [
        "secretKey",
        "JSON Body",
        "str",
        "Returned secretKey field."
      ],
      [
        "principal",
        "JSON Body",
        "str",
        "Returned principal field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X POST \"http://127.0.0.1:8081/admin/security/access-keys\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"principal\": \"restic-agent\",\n  \"grants\": [\n    {\n      \"bucket\": \"macbook-backup\",\n      \"keyPrefix\": \"\",\n      \"permission\": \"READ_WRITE\"\n    }\n  ]\n}'",
    "httpExample": "POST /admin/security/access-keys HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 201 Created"
  },
  {
    "name": "AdminUpdateAccessKeyGrants",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "PUT",
    "uri": "/admin/security/access-keys/{accessKey}/grants",
    "status": "implemented-and-validated",
    "iam": "admin:write",
    "summary": "Replaces bucket/prefix permission grants (READ_ONLY, READ_WRITE, OWNER) for an existing access key or user.",
    "description": "Replaces bucket/prefix permission grants (READ_ONLY, READ_WRITE, OWNER) for an existing access key or user.",
    "authNotes": "Isolated listener on :8081. Requires admin:write.",
    "requestSyntax": "PUT /admin/security/access-keys/{accessKey}/grants HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...\nContent-Type: application/json\nContent-Length: 118\n\n{\n  \"grants\": [\n    {\n      \"bucket\": \"team-files\",\n      \"keyPrefix\": \"\",\n      \"permission\": \"READ_ONLY\"\n    }\n  ]\n}",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:write."
      ]
    ],
    "requestBody": [
      [
        "grants",
        "list",
        "Yes",
        "Request field grants."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"updated\": true\n}",
    "responseElements": [
      [
        "updated",
        "JSON Body",
        "bool",
        "Returned updated field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X PUT \"http://127.0.0.1:8081/admin/security/access-keys/AKIA01/grants\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"grants\": [\n    {\n      \"bucket\": \"team-files\",\n      \"keyPrefix\": \"\",\n      \"permission\": \"READ_ONLY\"\n    }\n  ]\n}'",
    "httpExample": "PUT /admin/security/access-keys/{accessKey}/grants HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminRevokeAccessKey",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "DELETE",
    "uri": "/admin/security/access-keys/{accessKey}",
    "status": "implemented-and-validated",
    "iam": "admin:write",
    "summary": "Immediately revokes an S3 access key across all data-plane protocols.",
    "description": "Immediately revokes an S3 access key across all data-plane protocols.",
    "authNotes": "Isolated listener on :8081. Requires admin:write.",
    "requestSyntax": "DELETE /admin/security/access-keys/{accessKey} HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:write."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"revoked\": true\n}",
    "responseElements": [
      [
        "revoked",
        "JSON Body",
        "bool",
        "Returned revoked field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X DELETE \"http://127.0.0.1:8081/admin/security/access-keys/AKIA01\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "DELETE /admin/security/access-keys/{accessKey} HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminListUsers",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/security/users",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Lists human user accounts (shared across Web Console, WebDAV, SMB, Time Machine, and Magrathea Drive).",
    "description": "Lists human user accounts (shared across Web Console, WebDAV, SMB, Time Machine, and Magrathea Drive).",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/security/users HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"items\": [\n    {\n      \"username\": \"mario\",\n      \"revoked\": false\n    }\n  ]\n}",
    "responseElements": [
      [
        "items",
        "JSON Body",
        "list",
        "Returned items field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/security/users\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/security/users HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminCreateUser",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "POST",
    "uri": "/admin/security/users",
    "status": "implemented-and-validated",
    "iam": "admin:write",
    "summary": "Creates a human user account (Username + Password >= 8 chars) valid immediately across Web UI, WebDAV, SMB, Time Machine, and Drive.",
    "description": "Creates a human user account (Username + Password >= 8 chars) valid immediately across Web UI, WebDAV, SMB, Time Machine, and Drive.",
    "authNotes": "Isolated listener on :8081. Requires admin:write.",
    "requestSyntax": "POST /admin/security/users HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...\nContent-Type: application/json\nContent-Length: 168\n\n{\n  \"username\": \"mario\",\n  \"password\": \"********\",\n  \"grants\": [\n    {\n      \"bucket\": \"team-files\",\n      \"keyPrefix\": \"\",\n      \"permission\": \"READ_WRITE\"\n    }\n  ]\n}",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:write."
      ]
    ],
    "requestBody": [
      [
        "username",
        "str",
        "Yes",
        "Request field username."
      ],
      [
        "password",
        "str",
        "Yes",
        "Request field password."
      ],
      [
        "grants",
        "list",
        "Yes",
        "Request field grants."
      ]
    ],
    "responseSyntax": "HTTP/1.1 201 Created\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"username\": \"mario\",\n  \"principal\": \"mario\",\n  \"revoked\": false\n}",
    "responseElements": [
      [
        "username",
        "JSON Body",
        "str",
        "Returned username field."
      ],
      [
        "principal",
        "JSON Body",
        "str",
        "Returned principal field."
      ],
      [
        "revoked",
        "JSON Body",
        "bool",
        "Returned revoked field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X POST \"http://127.0.0.1:8081/admin/security/users\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"username\": \"mario\",\n  \"password\": \"********\",\n  \"grants\": [\n    {\n      \"bucket\": \"team-files\",\n      \"keyPrefix\": \"\",\n      \"permission\": \"READ_WRITE\"\n    }\n  ]\n}'",
    "httpExample": "POST /admin/security/users HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 201 Created"
  },
  {
    "name": "AdminUpdateUserPassword",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "PUT",
    "uri": "/admin/security/users/{username}/password",
    "status": "implemented-and-validated",
    "iam": "admin:write",
    "summary": "Rotates a human user's password across all multi-protocol adapters.",
    "description": "Rotates a human user's password across all multi-protocol adapters.",
    "authNotes": "Isolated listener on :8081. Requires admin:write.",
    "requestSyntax": "PUT /admin/security/users/{username}/password HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...\nContent-Type: application/json\nContent-Length: 39\n\n{\n  \"password\": \"new-strong-password\"\n}",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:write."
      ]
    ],
    "requestBody": [
      [
        "password",
        "str",
        "Yes",
        "Request field password."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"username\": \"mario\",\n  \"updated\": true\n}",
    "responseElements": [
      [
        "username",
        "JSON Body",
        "str",
        "Returned username field."
      ],
      [
        "updated",
        "JSON Body",
        "bool",
        "Returned updated field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X PUT \"http://127.0.0.1:8081/admin/security/users/mario/password\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\"password\": \"new-strong-password\"}'",
    "httpExample": "PUT /admin/security/users/{username}/password HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminRevokeUser",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "DELETE",
    "uri": "/admin/security/users/{username}",
    "status": "implemented-and-validated",
    "iam": "admin:write",
    "summary": "Disables and revokes a human user account immediately.",
    "description": "Disables and revokes a human user account immediately.",
    "authNotes": "Isolated listener on :8081. Requires admin:write.",
    "requestSyntax": "DELETE /admin/security/users/{username} HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:write."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"username\": \"mario\",\n  \"revoked\": true\n}",
    "responseElements": [
      [
        "username",
        "JSON Body",
        "str",
        "Returned username field."
      ],
      [
        "revoked",
        "JSON Body",
        "bool",
        "Returned revoked field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X DELETE \"http://127.0.0.1:8081/admin/security/users/mario\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "DELETE /admin/security/users/{username} HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminAuthenticateSession",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "POST",
    "uri": "/admin/security/session",
    "status": "implemented-and-validated",
    "iam": "Valid Username+Password or homelab QuickConnect",
    "summary": "Authenticates an interactive Storage Console tab session and optionally issues a scoped mgt_adm_... Bearer Admin API token (admin:read, bucket:manage, admin:write).",
    "description": "Authenticates an interactive Storage Console tab session and optionally issues a scoped mgt_adm_... Bearer Admin API token (admin:read, bucket:manage, admin:write).",
    "authNotes": "Isolated listener on :8081. Requires Valid Username+Password or homelab QuickConnect.",
    "requestSyntax": "POST /admin/security/session HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...\nContent-Type: application/json\nContent-Length: 130\n\n{\n  \"username\": \"mario\",\n  \"password\": \"********\",\n  \"scopes\": [\n    \"admin:read\",\n    \"bucket:manage\"\n  ],\n  \"ttlSeconds\": 3600\n}",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: Valid Username+Password or homelab QuickConnect."
      ]
    ],
    "requestBody": [
      [
        "username",
        "str",
        "Yes",
        "Request field username."
      ],
      [
        "password",
        "str",
        "Yes",
        "Request field password."
      ],
      [
        "scopes",
        "list",
        "Yes",
        "Request field scopes."
      ],
      [
        "ttlSeconds",
        "int",
        "Yes",
        "Request field ttlSeconds."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"authenticated\": true,\n  \"principal\": \"mario\",\n  \"adminToken\": \"mgt_adm_...\",\n  \"adminTokenScopes\": [\n    \"admin:read\",\n    \"bucket:manage\"\n  ]\n}",
    "responseElements": [
      [
        "authenticated",
        "JSON Body",
        "bool",
        "Returned authenticated field."
      ],
      [
        "principal",
        "JSON Body",
        "str",
        "Returned principal field."
      ],
      [
        "adminToken",
        "JSON Body",
        "str",
        "Returned adminToken field."
      ],
      [
        "adminTokenScopes",
        "JSON Body",
        "list",
        "Returned adminTokenScopes field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X POST \"http://127.0.0.1:8081/admin/security/session\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"username\": \"mario\",\n  \"password\": \"********\",\n  \"scopes\": [\n    \"admin:read\",\n    \"bucket:manage\"\n  ],\n  \"ttlSeconds\": 3600\n}'",
    "httpExample": "POST /admin/security/session HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetExpiryPolicy",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/expiry-policy",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Returns the consensus-committed cluster incomplete-multipart-upload idle expiry policy (version, idleAgeSeconds, digest).",
    "description": "Returns the consensus-committed cluster incomplete-multipart-upload idle expiry policy (version, idleAgeSeconds, digest).",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/expiry-policy HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"configured\": true,\n  \"version\": 1,\n  \"idleAgeSeconds\": 604800\n}",
    "responseElements": [
      [
        "configured",
        "JSON Body",
        "bool",
        "Returned configured field."
      ],
      [
        "version",
        "JSON Body",
        "int",
        "Returned version field."
      ],
      [
        "idleAgeSeconds",
        "JSON Body",
        "int",
        "Returned idleAgeSeconds field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/expiry-policy\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/expiry-policy HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminCommitExpiryPolicy",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "POST",
    "uri": "/admin/expiry-policy",
    "status": "implemented-and-validated",
    "iam": "admin:write",
    "summary": "Commits a new versioned cluster multipart idle-age expiry policy through Apache Ratis consensus.",
    "description": "Commits a new versioned cluster multipart idle-age expiry policy through Apache Ratis consensus.",
    "authNotes": "Isolated listener on :8081. Requires admin:write.",
    "requestSyntax": "POST /admin/expiry-policy HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...\nContent-Type: application/json\nContent-Length: 30\n\n{\n  \"idleAgeSeconds\": 604800\n}",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:write."
      ]
    ],
    "requestBody": [
      [
        "idleAgeSeconds",
        "int",
        "Yes",
        "Request field idleAgeSeconds."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"version\": 2,\n  \"idleAgeSeconds\": 604800\n}",
    "responseElements": [
      [
        "version",
        "JSON Body",
        "int",
        "Returned version field."
      ],
      [
        "idleAgeSeconds",
        "JSON Body",
        "int",
        "Returned idleAgeSeconds field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X POST \"http://127.0.0.1:8081/admin/expiry-policy\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\"idleAgeSeconds\": 604800}'",
    "httpExample": "POST /admin/expiry-policy HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminGetClusterMembership",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "GET",
    "uri": "/admin/cluster/membership",
    "status": "implemented-and-validated",
    "iam": "admin:read",
    "summary": "Returns current Apache Ratis cluster voter topology, node UUIDs, health states, and capacityWeight distribution (N >= 3).",
    "description": "Returns current Apache Ratis cluster voter topology, node UUIDs, health states, and capacityWeight distribution (N >= 3).",
    "authNotes": "Isolated listener on :8081. Requires admin:read.",
    "requestSyntax": "GET /admin/cluster/membership HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:read."
      ]
    ],
    "requestBody": [],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"voters\": [\n    {\n      \"nodeId\": \"node-a\",\n      \"capacityWeight\": 100,\n      \"leader\": true\n    }\n  ]\n}",
    "responseElements": [
      [
        "voters",
        "JSON Body",
        "list",
        "Returned voters field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X GET \"http://127.0.0.1:8081/admin/cluster/membership\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\"",
    "httpExample": "GET /admin/cluster/membership HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  },
  {
    "name": "AdminApplyClusterMembership",
    "service": "Admin Control Plane (:8081/admin)",
    "group": "admin-sts",
    "groupTitle": "11.12 STS Identity Federation (:8080/sts) & Admin Control Plane (:8081/admin)",
    "method": "POST",
    "uri": "/admin/cluster/membership",
    "status": "implemented-and-validated",
    "iam": "admin:write",
    "summary": "Applies an online capacity-weighted cluster membership or weight transition fenced by SNAPSHOT_VERSION_12 consensus epochs.",
    "description": "Applies an online capacity-weighted cluster membership or weight transition fenced by SNAPSHOT_VERSION_12 consensus epochs.",
    "authNotes": "Isolated listener on :8081. Requires admin:write.",
    "requestSyntax": "POST /admin/cluster/membership HTTP/1.1\nHost: 127.0.0.1:8081\nAuthorization: Bearer mgt_adm_...\nContent-Type: application/json\nContent-Length: 78\n\n{\n  \"action\": \"UPDATE_WEIGHT\",\n  \"nodeId\": \"node-c\",\n  \"capacityWeight\": 200\n}",
    "requestParams": [
      [
        "Authorization",
        "Header",
        "Bearer mgt_adm_* | OAuth2 JWT",
        "Conditional",
        "Required scope: admin:write."
      ]
    ],
    "requestBody": [
      [
        "action",
        "str",
        "Yes",
        "Request field action."
      ],
      [
        "nodeId",
        "str",
        "Yes",
        "Request field nodeId."
      ],
      [
        "capacityWeight",
        "int",
        "Yes",
        "Request field capacityWeight."
      ]
    ],
    "responseSyntax": "HTTP/1.1 200 OK\nDate: Wed, 30 Dec 2026 12:00:00 GMT\nContent-Type: application/json\n\n{\n  \"status\": \"COMMITTED\",\n  \"epoch\": 14\n}",
    "responseElements": [
      [
        "status",
        "JSON Body",
        "str",
        "Returned status field."
      ],
      [
        "epoch",
        "JSON Body",
        "int",
        "Returned epoch field."
      ]
    ],
    "errors": [
      [
        "401 Unauthorized",
        "401 Unauthorized",
        "Missing or invalid Bearer token / JWT."
      ],
      [
        "403 Forbidden",
        "403 Forbidden",
        "Token lacks required scope (admin:read, bucket:manage, or admin:write)."
      ],
      [
        "503 Service Unavailable",
        "503 Service Unavailable",
        "Requested optional provider is not active in the current runtime profile."
      ]
    ],
    "cliExample": "curl -s -X POST \"http://127.0.0.1:8081/admin/cluster/membership\" \\\n  -H \"Authorization: Bearer $MAGRATHEA_ADMIN_TOKEN\" \\\n  -H \"Content-Type: application/json\" -d '{\n  \"action\": \"UPDATE_WEIGHT\",\n  \"nodeId\": \"node-c\",\n  \"capacityWeight\": 200\n}'",
    "httpExample": "POST /admin/cluster/membership HTTP/1.1\nHost: 127.0.0.1:8081\n\nHTTP/1.1 200 OK"
  }
];
