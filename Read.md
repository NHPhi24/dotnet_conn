# migrations

dotnet ef migrations add MirgrationName
dotnet ef migrations list
dotnet ef migrations remove
dotnet ef migrations script
dotnet ef database update [MigrationName]

Tạo migratons với DB dã có
dotnet ef migrations script --output migrations.sql
